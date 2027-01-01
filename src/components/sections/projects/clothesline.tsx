"use client";

import { Doodle, PenFrame, PenLayer } from "@/components/doodle";
import { INK, penBox } from "@/components/doodle/pen";
import { activityPhotos } from "@/data/activity-photos";
import { useLanguage } from "@/lib/i18n/language-context";
import { SafeImage } from "./safe-image";
import type { ProjectItem } from "./types";

const CLIPS = ["#F3B9C4", "#A9D5C6", "#F6D98B", "#B9CDEB", "#D0C1E8", "#F4C29E"];

/** 빨랫줄에 집게로 사진을 걸어 둔 활동 목록 */
export function Clothesline({ items, onOpen }: { items: ProjectItem[]; onOpen: (item: ProjectItem) => void }) {
  const { t } = useLanguage();
  const order = (item: ProjectItem) => {
    const at = activityPhotos.findIndex((photo) => photo.title === item.title);
    return at === -1 ? activityPhotos.length : at;
  };

  return (
    <ul className="clothesline">
      {[...items].sort((a, b) => order(a) - order(b)).map((item, i) => {
        const hung = activityPhotos.find((photo) => photo.title === item.title);
        const year = item.period?.match(/\d{4}(?!.*\d{4})/)?.[0];
        return (
          <li key={item.title}>
            <PenLayer
              draw={(w) => <path d={`M0 6Q${w / 2} 18 ${w} 6`} fill="none" stroke={INK} strokeWidth={1.7} strokeLinecap="round" />}
            />
            <article className="clothesline__card pen-host">
              <PenFrame seed={60 + i} fill="#fff" />
              <span className="clothesline__clip pen-host" aria-hidden="true">
                <PenLayer
                  draw={(w, h) => (
                    <path
                      d={`${penBox(0, 0, w, h, 80 + i, [3, 3, 3, 3], 0.5)}M1 ${h * 0.42}H${w - 1}`}
                      fill={CLIPS[i % CLIPS.length]}
                      stroke={INK}
                      strokeWidth={1.6}
                    />
                  )}
                />
              </span>
              <div className="clothesline__photo">
                {hung?.photo ? (
                  <SafeImage src={hung.photo} alt="" fill sizes="(max-width: 700px) 50vw, 330px" />
                ) : (
                  <Doodle name="medal" width={104} height={92} line={1.8} />
                )}
              </div>
              <h3>
                {/* 버튼의 누르는 자리가 사진 전체를 덮는다 */}
                <button type="button" onClick={() => onOpen(item)}>
                  <span>{t(item.title, item.titleEn)}</span>
                </button>
              </h3>
              <p>{[year, hung && t(hung.line.ko, hung.line.en)].filter(Boolean).join(" / ")}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
