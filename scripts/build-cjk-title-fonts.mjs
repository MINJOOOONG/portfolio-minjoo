// 제목용 중국어·일본어 글꼴 CSS를 만든다. 글꼴 파일은 본문과 같고, 영어 손글씨와 키가 맞도록 크기만 줄인다.
// 글꼴 패키지를 올린 뒤에 다시 실행: node scripts/build-cjk-title-fonts.mjs
import { readFileSync, writeFileSync } from "node:fs";

const fonts = [
  { dir: "lxgw-wenkai-webfont", css: "lxgwwenkai-regular.css", family: "LXGW WenKai", out: "lxgw-wenkai-title.css" },
  { dir: "@fontsource/zen-kurenaido", css: "index.css", family: "Zen Kurenaido", out: "zen-kurenaido-title.css" },
];

for (const { dir, css, family, out } of fonts) {
  const source = readFileSync(`node_modules/${dir}/${css}`, "utf8");
  const result = source
    .replaceAll(`'${family}'`, `'${family} Title'`)
    .replace(/url\(['"]?\.\/files\/([^'")]+)['"]?\)/g, `url('../../../node_modules/${dir}/files/$1')`)
    .replaceAll("font-display: swap;", "font-display: swap;\n  size-adjust: 86%;");
  writeFileSync(`src/styles/fonts/${out}`, result);
}
