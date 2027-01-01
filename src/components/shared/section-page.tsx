import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Wave } from "@/components/doodle";

/** 포트폴리오의 화면 한 장. 안쪽이 스스로 스크롤된다. */
export function SectionPage({
  title,
  aside,
  children,
  pinned,
}: {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  /** 화면은 그대로 두고 이 길이(px)만큼 스크롤할 수 있게 한다 */
  pinned?: number;
}) {
  return (
    <div className={cn("section-page", pinned !== undefined && "section-page--pinned")} data-scroller>
      <div className="section-page__inner">
        <div className="section-page__head">
          <h2>
            <Wave>{title}</Wave>
          </h2>
          {aside}
        </div>
        {children}
      </div>
      {pinned !== undefined && <div style={{ height: pinned }} aria-hidden="true" />}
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
