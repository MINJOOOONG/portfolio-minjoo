"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Doodle, Loop, MacBook, NotebookPaper, Wave } from "@/components/doodle";
import { Guestbook } from "@/components/shared/guestbook";
import { SiteNavbar } from "@/components/shared/site-navbar";
import { Viewers } from "@/components/shared/viewers";
import { contactProfile } from "@/data/profile-data";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import { SECTIONS, type SectionId } from "@/lib/sections";

export function HomePage() {
  const { lang } = useLanguage();
  const [pointed, setPointed] = useState<SectionId>("about");

  return (
    <>
      <SiteNavbar />
      <main className="home">
        <Link href="/portfolio#about" className="home__mac" aria-label={locale["entry.ariaLabel"][lang]}>
          <MacBook>
            <Image
              src={contactProfile.photo}
              alt={contactProfile.name}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 760px"
              className="home__photo"
            />
            <span className="home__hello">{locale["home.hello"][lang]}</span>
          </MacBook>
        </Link>

        <div className="home__menu pen-host">
          <NotebookPaper />
          <h1>
            <Wave>{locale["hero.name"][lang]}</Wave>
          </h1>
          <p className="home__sub">
            {locale["home.role"][lang]}
            <br />
            {locale["home.motto"][lang]}
          </p>
          <nav className="home__items" aria-label="Portfolio">
            {SECTIONS.map(({ id, label, doodle }) => (
              <Link
                key={id}
                href={`/portfolio#${id}`}
                onPointerEnter={() => setPointed(id)}
                onFocus={() => setPointed(id)}
              >
                <Doodle name={doodle} width={34} height={32} line={1.5} />
                {pointed === id ? <Loop>{label}</Loop> : <span>{label}</span>}
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Guestbook />
      <Viewers />
    </>
  );
}
