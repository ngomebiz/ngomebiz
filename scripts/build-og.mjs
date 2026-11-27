// Renders the social share image, touch icon, favicon and header logo.
// scripts/app-icon.png is the app's icon (1024px, transparent, shield centred).
import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const icon = `data:image/png;base64,${readFileSync("scripts/app-icon.png").toString("base64")}`;

const render = (svg, out, width) => {
  const png = new Resvg(svg.replaceAll('href="app-icon.png"', `href="${icon}"`), {
    fitTo: { mode: "width", value: width },
    font: { loadSystemFonts: true, defaultFontFamily: "Helvetica" },
  }).render().asPng();
  writeFileSync(out, png);
  console.log(`${out} ${(png.length / 1024).toFixed(0)} KB`);
};

// Square crop of the icon around its centre: 640 hugs the shield, 1024 is the full icon
const iconSvg = (crop, background = "none") => {
  const o = (1024 - crop) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o} ${o} ${crop} ${crop}">
    <rect x="${o}" y="${o}" width="${crop}" height="${crop}" fill="${background}"/>
    <image href="app-icon.png" width="1024" height="1024"/>
  </svg>`;
};

render(readFileSync("scripts/og.svg", "utf8"), "site/og-image.png", 1200);
// iOS shows transparency as black, so the touch icon gets the app's white background
render(iconSvg(1024, "#fff"), "site/apple-touch-icon.png", 180);
// Google shows favicons in results at multiples of 48px
render(iconSvg(640), "site/favicon.png", 96);
render(iconSvg(640), "site/logo.png", 128);
