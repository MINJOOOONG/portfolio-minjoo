import { type ReactNode } from "react";
import { Wave } from "@/components/doodle";

/** 포트폴리오의 화면 한 장. 안쪽이 스스로 스크롤된다. */
export function SectionPage({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="section-page" data-scroller>
      <div className="section-page__inner">
        <div className="section-page__head">
          <h2>
            <Wave>{title}</Wave>
          </h2>
          {aside}
        </div>
        {children}
      </div>
    </div>
  );
}

/** 기술 이름을 빗금으로 나눈 줄 */
export function TagLine({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="tag-line">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
