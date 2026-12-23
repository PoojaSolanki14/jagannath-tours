#!/usr/bin/env node
/**
 * Finds the photos in public/images/ and writes src/data/photos.generated.json,
 * so a photo shows on the website just by uploading it to the right folder.
 * Runs automatically before "npm run dev" and "npm run build". See PHOTOS-GUIDE.md.
 *
 *   public/images/vehicles/<vehicle-slug>/     photos of one vehicle (first one is the main photo)
 *   public/images/packages/<package-slug>/     photo of one tour package
 *   public/images/destinations/<place>.jpg     homepage postcards
 *   public/images/gallery/<fleet|destinations|team|trips>/   gallery page
 *   public/images/about/                       About Us photo
 *   public/images/hero/                        big photo at the top of the homepage
 */
import { readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../public/images/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const OUT = new URL("../src/data/photos.generated.json", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const IMG = /\.(jpe?g|png|webp|avif)$/i;

const dirs = (p) => (existsSync(p) ? readdirSync(p).filter((n) => statSync(join(p, n)).isDirectory()) : []);
const files = (p) =>
  existsSync(p)
    ? readdirSync(p)
        .filter((n) => IMG.test(n) && statSync(join(p, n)).isFile())
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    : [];
/** "02-front-view.jpg" -> "Front view" */
const altFrom = (name) => {
  const t = name.replace(IMG, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : "Photo";
};
const url = (...parts) => "/images/" + parts.map(encodeURIComponent).join("/");
const byFolder = (section) =>
  Object.fromEntries(
    dirs(join(ROOT, section))
      .map((d) => [d.toLowerCase(), files(join(ROOT, section, d)).map((f) => ({ src: url(section, d, f), alt: altFrom(f) }))])
      .filter(([, list]) => list.length),
  );

const galleryCats = { fleet: "Fleet", destinations: "Destinations", team: "Team", trips: "Trips" };
const gallery = [];
for (const [folder, category] of Object.entries(galleryCats)) {
  for (const f of files(join(ROOT, "gallery", folder))) gallery.push({ src: url("gallery", folder, f), alt: altFrom(f), category });
}

const result = {
  vehicles: byFolder("vehicles"),
  packages: byFolder("packages"),
  destinations: Object.fromEntries(files(join(ROOT, "destinations")).map((f) => [f.replace(IMG, "").toLowerCase(), url("destinations", f)])),
  gallery,
  about: files(join(ROOT, "about")).map((f) => ({ src: url("about", f), alt: altFrom(f) }))[0] ?? null,
  hero: files(join(ROOT, "hero")).map((f) => url("hero", f))[0] ?? null,
};
writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n");
const n = Object.values(result.vehicles).flat().length + Object.values(result.packages).flat().length + Object.keys(result.destinations).length + gallery.length + (result.about ? 1 : 0) + (result.hero ? 1 : 0);
console.log(`[photos] ${n} photo(s) found in public/images`);
