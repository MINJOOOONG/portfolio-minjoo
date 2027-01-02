"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Doodle, PenLayer } from "@/components/doodle";
import { INK, penBox } from "@/components/doodle/pen";
import { GUESTBOOK_MESSAGE_MAX, GUESTBOOK_NAME_MAX, type GuestbookEntry } from "@/lib/guestbook-types";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";

const OPEN_EVENT = "open-guestbook";
/** 분필 색 */
const CHALKS = ["#FFFFFF", "#FBE3A1", "#F9C9D2", "#C9DEF6", "#CDEBDD"];

/** 글마다 쓴 언어가 달라서 글꼴과 줄바꿈을 글에 맞춘다 */
const langOf = (text: string) =>
  /[가-힣]/.test(text) ? "ko" : /[ぁ-ヿ]/.test(text) ? "ja" : /[一-鿿]/.test(text) ? "zh" : "en";

export const openGuestbook = () => window.dispatchEvent(new Event(OPEN_EVENT));

/** 화면 왼쪽 아래의 작은 칠판. 누르면 방명록 칠판이 열린다. */
export function Guestbook() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  return (
    <>
      <button type="button" className="guestbook-button" onClick={openGuestbook} aria-haspopup="dialog">
        <Doodle name="chalkboard" width={84} height={74} line={1.6} />
        {locale["guestbook.title"][lang]}
      </button>
      {open && <Chalkboard onClose={() => setOpen(false)} />}
    </>
  );
}

type Notice = "sending" | "saved" | "link" | "words" | "limit" | "failed" | null;

function Chalkboard({ onClose }: { onClose: () => void }) {
  const { lang } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<GuestbookEntry[] | "loading" | "failed">("loading");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<Notice>(null);

  useEffect(() => dialogRef.current?.showModal(), []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/guestbook", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("unavailable"))))
      .then((data: { entries: GuestbookEntry[] }) => setEntries(data.entries))
      .catch(() => {
        if (!controller.signal.aborted) setEntries("failed");
      });
    return () => controller.abort();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (notice === "sending") return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setNotice("sending");
    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data: { entry?: GuestbookEntry; error?: string } = await response.json();
      if (!response.ok || !data.entry) {
        setNotice(data.error === "link" || data.error === "words" ? data.error : response.status === 429 ? "limit" : "failed");
        return;
      }
      const { entry } = data;
      setEntries((old) => [entry, ...(Array.isArray(old) ? old.filter(({ id }) => id !== entry.id) : [])]);
      setMessage("");
      setNotice("saved");
      listRef.current?.scrollTo({ top: 0 });
    } catch {
      setNotice("failed");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      role="dialog"
      className="chalkboard"
      aria-labelledby="guestbook-title"
      data-modal-overlay
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
    >
      <div className="chalkboard__board pen-host">
        <PenLayer
          draw={(w, h) => (
            <g stroke={INK} strokeWidth={2} strokeLinejoin="round">
              <path d={penBox(1, 1, w - 2, h - 2, 61, [10, 11, 10, 12], 2)} fill="#DDB27C" />
              <path d={penBox(17, 17, w - 34, h - 34, 62, [6, 7, 6, 8], 1.6)} fill="#3D7566" />
            </g>
          )}
        />
        <div className="chalkboard__head">
          <h2 id="guestbook-title">{locale["guestbook.title"][lang]}</h2>
          <p>{locale["guestbook.intro"][lang]}</p>
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label={locale["projects.close"][lang]}>
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 3.4L17.2 16.8M16.8 3L3.2 17" />
            </svg>
          </button>
        </div>

        <div className="chalkboard__notes" ref={listRef} tabIndex={0} aria-label={locale["guestbook.notes"][lang]}>
          {Array.isArray(entries) && entries.length > 0 ? (
            <ul>
              {entries.map((entry) => (
                <li key={entry.id} lang={langOf(entry.message)} style={{ color: CHALKS[parseInt(entry.id.slice(0, 4), 16) % CHALKS.length] }}>
                  <p>{entry.message}</p>
                  <p className="chalkboard__from">
                    {entry.name}
                    <time dateTime={entry.at}>{entry.at.slice(0, 10).replaceAll("-", ".")}</time>
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="chalkboard__empty">
              {locale[entries === "loading" ? "guestbook.loading" : entries === "failed" ? "guestbook.unavailable" : "guestbook.empty"][lang]}
            </p>
          )}
        </div>

        <form className="chalkboard__form" onSubmit={submit}>
          <input name="name" required maxLength={GUESTBOOK_NAME_MAX} autoComplete="nickname" placeholder={locale["guestbook.name"][lang]} aria-label={locale["guestbook.name"][lang]} />
          <input
            name="message"
            required
            maxLength={GUESTBOOK_MESSAGE_MAX}
            autoComplete="off"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (notice !== "sending") setNotice(null);
            }}
            placeholder={locale["guestbook.message"][lang]}
            aria-label={locale["guestbook.message"][lang]}
          />
          {/* 자동 프로그램을 거르는 칸 */}
          <input name="website" className="chalkboard__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" disabled={notice === "sending"}>
            {locale["guestbook.send"][lang]}
          </button>
          <p role="status">
            {notice ? locale[`guestbook.${notice}`][lang] : `${locale["guestbook.rule"][lang]} ${message.length}/${GUESTBOOK_MESSAGE_MAX}`}
          </p>
        </form>
      </div>
    </dialog>
  );
}
