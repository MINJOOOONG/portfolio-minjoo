"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from "react";
import { Doodle, PenLayer } from "@/components/doodle";
import { INK, penBox } from "@/components/doodle/pen";
import { BOARD_FULL_MIN, type GuestbookEntry, type GuestbookNote } from "@/lib/guestbook-types";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { Note } from "./note";
import { emptyDraft, Slate } from "./slate";

const OPEN_EVENT = "open-guestbook";

export const openGuestbook = () => window.dispatchEvent(new Event(OPEN_EVENT));

const SPOT_KEY = "guestbook-button-spot";
/** 이만큼 움직여야 누른 것이 아니라 끈 것으로 본다 */
const DRAG_START = 6;

const noUpdates = () => () => {};
const savedSpot = () => localStorage.getItem(SPOT_KEY);

function parseSpot(saved: string | null): Spot | null {
  const [x, y] = (saved ?? "").split(",").map(Number);
  return saved && x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null;
}

/** 휴대폰에서 화면 아래를 차지하는 메뉴의 높이. 칠판이 메뉴를 가리지 않게 한다. */
function tabBarHeight() {
  const bar = document.querySelector(".site-nav__tabs")?.getBoundingClientRect();
  return bar && bar.top > window.innerHeight / 2 ? bar.height : 0;
}

/** 모든 화면에 떠 있는 작은 칠판. 누르면 방명록 칠판이 열리고, 끌면 옮겨진다. 옮긴 자리는 방문자의 브라우저에 남는다. */
export function Guestbook() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const saved = useSyncExternalStore(noUpdates, savedSpot, () => null);
  const [moved, setMoved] = useState<Spot | null>(null);
  const dragRef = useRef<{ startX: number; startY: number; dx: number; dy: number; at: Spot | null } | null>(null);
  const draggedRef = useRef(false);
  const spot = moved ?? parseSpot(saved);

  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    draggedRef.current = false;
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const box = event.currentTarget.getBoundingClientRect();
    dragRef.current = { startX: event.clientX, startY: event.clientY, dx: event.clientX - box.left, dy: event.clientY - box.top, at: null };
  };

  const drag = (event: PointerEvent<HTMLButtonElement>) => {
    const from = dragRef.current;
    if (!from || !event.isPrimary) return;
    if (!from.at && Math.hypot(event.clientX - from.startX, event.clientY - from.startY) < DRAG_START) return;
    draggedRef.current = true;
    // 화면 크기가 바뀌어도 밖으로 나가지 않게, 움직일 수 있는 폭에 대한 비율로 둔다
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = (value: number, room: number) => Math.min(1, Math.max(0, value / room));
    from.at = {
      x: ratio(event.clientX - from.dx, window.innerWidth - box.width),
      y: ratio(event.clientY - from.dy, window.innerHeight - tabBarHeight() - box.height),
    };
    setMoved(from.at);
  };

  const drop = () => {
    const at = dragRef.current?.at;
    dragRef.current = null;
    if (at) localStorage.setItem(SPOT_KEY, `${at.x.toFixed(4)},${at.y.toFixed(4)}`);
  };

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  return (
    <>
      <button
        type="button"
        className="guestbook-button"
        aria-label={locale["guestbook.title"][lang]}
        title={locale["guestbook.title"][lang]}
        aria-haspopup="dialog"
        style={spot ? { position: "fixed", left: `${spot.x * 100}%`, top: `calc((100% - var(--floor)) * ${spot.y})`, right: "auto", bottom: "auto", translate: `${spot.x * -100}% ${spot.y * -100}%` } : undefined}
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        onClick={() => {
          if (!draggedRef.current) openGuestbook();
          draggedRef.current = false;
        }}
      >
        <Doodle name="chalkboard" width={96} height={91} line={1.8} />
      </button>
      {open && <Chalkboard onClose={() => setOpen(false)} />}
    </>
  );
}

type Notice = "sending" | "saved" | "link" | "words" | "limit" | "failed" | "told" | "alertFailed" | null;
type Spot = { x: number; y: number };

const clamp = (value: number, max: number) => Math.round(Math.min(Math.max(value, 0), Math.max(max, 0)));

/** 다른 글에서 가장 먼 자리 */
function emptySpot(entries: GuestbookEntry[]): Spot {
  let best = { x: 380, y: 360 };
  let far = -1;
  for (const y of [360, 60, 620]) {
    for (const x of [380, 60, 700]) {
      const near = Math.min(9999, ...entries.map((entry) => Math.hypot(entry.x - x, (entry.y - y) * 0.55)));
      if (near > far) [best, far] = [{ x, y }, near];
    }
  }
  return best;
}

function Chalkboard({ onClose }: { onClose: () => void }) {
  const { lang } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const grabRef = useRef<Spot | null>(null);
  const [step, setStep] = useState<"look" | "write" | "place">("look");
  const [entries, setEntries] = useState<GuestbookEntry[] | "loading" | "failed">("loading");
  const [canAlert, setCanAlert] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [spot, setSpot] = useState<Spot>({ x: 380, y: 360 });
  const [notice, setNotice] = useState<Notice>(null);

  useEffect(() => dialogRef.current?.showModal(), []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/guestbook", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("unavailable"))))
      .then((data: { entries: GuestbookEntry[]; canAlert: boolean }) => {
        setEntries(data.entries);
        setCanAlert(data.canAlert);
      })
      .catch(() => {
        if (!controller.signal.aborted) setEntries("failed");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (step !== "place") return;
    noteRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
    noteRef.current?.focus({ preventScroll: true });
  }, [step]);

  const list = Array.isArray(entries) ? entries : [];
  const note: GuestbookNote = {
    name: draft.name.trim(),
    message: draft.typing ? draft.message.trim() : "",
    strokes: draft.typing ? [] : draft.strokes,
    color: draft.color,
    ...spot,
  };

  /** 글이 칠판 밖으로 나가지 않는 자리에 놓는다 */
  const putAt = (x: number, y: number) => {
    const board = surfaceRef.current?.getBoundingClientRect();
    const box = noteRef.current?.getBoundingClientRect();
    if (!board || !box) return;
    setSpot({
      x: clamp(x, 1000 - (box.width / board.width) * 1000),
      y: clamp(y, 1000 - (box.height / board.height) * 1000),
    });
  };

  /** 화면 좌표를 칠판 좌표로 */
  const onBoard = (clientX: number, clientY: number) => {
    const board = surfaceRef.current!.getBoundingClientRect();
    return { x: ((clientX - board.left) / board.width) * 1000, y: ((clientY - board.top) / board.height) * 1000 };
  };

  const grab = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || notice === "sending") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = onBoard(event.clientX, event.clientY);
    grabRef.current = { x: at.x - spot.x, y: at.y - spot.y };
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (!grabRef.current || !event.isPrimary) return;
    const at = onBoard(event.clientX, event.clientY);
    putAt(at.x - grabRef.current.x, at.y - grabRef.current.y);
  };

  const nudge = (event: KeyboardEvent<HTMLDivElement>) => {
    const by = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -25], ArrowDown: [0, 25] }[event.key];
    if (!by || notice === "sending") return;
    event.preventDefault();
    putAt(spot.x + by[0], spot.y + by[1]);
  };

  const send = async () => {
    if (notice === "sending") return;
    setNotice("sending");
    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(note),
      });
      const data: { entry?: GuestbookEntry; error?: string } = await response.json();
      if (!response.ok || !data.entry) {
        setNotice(data.error === "link" || data.error === "words" ? data.error : response.status === 429 ? "limit" : "failed");
        return;
      }
      setEntries([data.entry, ...list]);
      setDraft({ ...emptyDraft, name: draft.name });
      setNotice("saved");
      setStep("look");
    } catch {
      setNotice("failed");
    }
  };

  const tellFull = async () => {
    setNotice("sending");
    const response = await fetch("/api/guestbook/full", { method: "POST" }).catch(() => null);
    setNotice(response?.ok || response?.status === 429 ? "told" : "alertFailed");
  };

  return (
    <dialog
      ref={dialogRef}
      role="dialog"
      className="chalkboard"
      aria-labelledby="guestbook-title"
      data-modal-overlay
      onClose={onClose}
      // 쓰던 글이 사라지지 않게, 글을 보고 있을 때만 바깥을 눌러 닫는다
      onClick={(event) => step === "look" && event.target === event.currentTarget && dialogRef.current?.close()}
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
          <p>{locale[step === "place" ? "guestbook.placeHow" : "guestbook.intro"][lang]}</p>
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label={locale["projects.close"][lang]}>
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 3.4L17.2 16.8M16.8 3L3.2 17" />
            </svg>
          </button>
        </div>

        {step === "write" ? (
          <Slate
            draft={draft}
            onChange={setDraft}
            onCancel={() => setStep("look")}
            onDone={() => {
              setNotice(null);
              setSpot(emptySpot(list));
              setStep("place");
            }}
          />
        ) : (
          <>
            <div className="chalkboard__view" tabIndex={0} role="group" aria-label={locale["guestbook.notes"][lang]}>
              <div
                ref={surfaceRef}
                className="chalkboard__surface"
                data-placing={step === "place" || undefined}
                onClick={(event) => {
                  const box = noteRef.current?.getBoundingClientRect();
                  if (step !== "place" || notice === "sending" || !box) return;
                  const at = onBoard(event.clientX - box.width / 2, event.clientY - box.height / 2);
                  putAt(at.x, at.y);
                }}
              >
                {/* 새로 쓴 글이 위에 오도록 오래된 글부터 그린다 */}
                {[...list].reverse().map((entry) => (
                  <Note key={entry.id} note={entry} at={entry.at} drawnLabel={locale["guestbook.drawn"][lang]} />
                ))}
                {step === "place" && (
                  <Note
                    ref={noteRef}
                    note={note}
                    drawnLabel={locale["guestbook.drawn"][lang]}
                    className="chalk-note--new"
                    role="group"
                    tabIndex={0}
                    aria-label={locale["guestbook.placeHow"][lang]}
                    onPointerDown={grab}
                    onPointerMove={drag}
                    onPointerUp={() => (grabRef.current = null)}
                    onPointerCancel={() => (grabRef.current = null)}
                    onKeyDown={nudge}
                    onClick={(event) => event.stopPropagation()}
                  />
                )}
              </div>
            </div>
            {step === "look" && list.length === 0 && (
              <p className="chalkboard__empty">
                {locale[entries === "loading" ? "guestbook.loading" : entries === "failed" ? "guestbook.unavailable" : "guestbook.empty"][lang]}
              </p>
            )}
            <div className="chalkboard__bar">
              <p role="status">{notice && locale[`guestbook.${notice}`][lang]}</p>
              {step === "place" ? (
                <>
                  <button type="button" onClick={() => setStep("write")} disabled={notice === "sending"}>{locale["guestbook.rewrite"][lang]}</button>
                  <button type="button" className="chalkboard__main" onClick={send} disabled={notice === "sending"}>{locale["guestbook.stick"][lang]}</button>
                </>
              ) : (
                <>
                  {canAlert && list.length >= BOARD_FULL_MIN && (
                    <button type="button" onClick={tellFull} disabled={notice === "sending" || notice === "told"}>{locale["guestbook.full"][lang]}</button>
                  )}
                  <button
                    type="button"
                    className="chalkboard__main"
                    disabled={entries === "loading" || entries === "failed"}
                    onClick={() => {
                      setNotice(null);
                      setStep("write");
                    }}
                  >
                    {locale["guestbook.write"][lang]}
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
