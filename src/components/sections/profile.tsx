"use client";

import { memo } from "react";
import Image from "next/image";
import { Doodle, NotebookPaper, PenFrame, type DoodleName } from "@/components/doodle";
import { openGuestbook } from "@/components/shared/guestbook";
import { SectionPage } from "@/components/shared/section-page";
import { contactLinks, contactProfile, type ContactLink } from "@/data/profile-data";
import { useLanguage } from "@/lib/i18n/language-context";
import locale from "@/lib/i18n/locale";
import type { CertificationItem, EducationItem } from "./education";

const LINK_DOODLES: Record<ContactLink["icon"], DoodleName> = {
  mail: "mail",
  github: "cat",
  globe: "save",
  linkedin: "link",
};

interface ContactSectionProps {
  educationItems?: EducationItem[];
  certificationItems?: CertificationItem[];
}

export const ContactSection = memo(function ContactSection({
  educationItems = [],
  certificationItems = [],
}: ContactSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <SectionPage title="Contact">
      <div className="contact">
        <div className="contact__profile">
          <div className="contact__photo pen-host">
            <Image src={contactProfile.photo} alt={contactProfile.name} fill sizes="300px" />
            <PenFrame front />
          </div>
          <div className="contact__info">
            <div>
              <h3>{contactProfile.name}</h3>
              {/* 휴대폰에서 사진 옆자리를 채운다 */}
              <p className="contact__sub">
                {locale["home.role"][lang]}
                <br />
                {locale["home.motto"][lang]}
              </p>
            </div>
            <ul className="contact__links">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    <Doodle name={LINK_DOODLES[link.icon]} width={38} height={34} line={1.5} />
                    <span className="pen-link">{link.label}</span>
                  </a>
                </li>
              ))}
              {/* 휴대폰과 태블릿에서는 떠 있는 칠판에 이름이 보이지 않으므로 여기에도 이름과 함께 둔다 */}
              <li className="contact__guestbook">
                <button type="button" onClick={openGuestbook} aria-haspopup="dialog">
                  <Doodle name="chalkboard" width={38} height={34} line={1.5} />
                  <span className="pen-link">{locale["guestbook.title"][lang]}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {(educationItems.length > 0 || certificationItems.length > 0) && (
          <div className="contact__notes pen-host">
            <NotebookPaper />
            {educationItems.length > 0 && (
              <section className="with-doodle">
                <Doodle name="cap" width={58} height={46} line={1.6} />
                <div>
                  <h4>Education</h4>
                  {educationItems.map((item) => (
                    <div key={item.school} className="contact__note">
                      <p>{t(item.school, item.schoolEn)}</p>
                      <p>
                        {t(item.major, item.majorEn)}
                        <br />
                        {item.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {certificationItems.length > 0 && (
              <section className="with-doodle">
                <Doodle name="medal" width={58} height={54} line={1.6} />
                <div>
                  <h4>Certifications</h4>
                  {certificationItems.map((item) => (
                    <div key={item.name} className="contact__note">
                      <p>{item.name}</p>
                      <p>{item.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </SectionPage>
  );
});
