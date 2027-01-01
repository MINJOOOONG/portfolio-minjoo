/** doodle: 홈 메뉴와 휴대폰 아래 메뉴에 그리는 그림 */
export const SECTIONS = [
  { id: "about", label: "About", doodle: "effect-none" },
  { id: "experience", label: "Experience", doodle: "train" },
  { id: "projects", label: "Projects", doodle: "filter-none" },
  { id: "articles", label: "Articles", doodle: "save" },
  { id: "skills", label: "Skills", doodle: "sticker-flower" },
  { id: "contact", label: "Contact", doodle: "mail" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export const SECTION_IDS: SectionId[] = SECTIONS.map(({ id }) => id);
