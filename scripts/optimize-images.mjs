// Converts the source photos in assets-src/ into web-ready WebP files in public/images/.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const team = [
  ["shaheen.jpeg", "shaheen"],
  ["tatheer.jpeg", "tatheer"],
  ["ali.png", "ali"],
  ["faras.png", "faras"],
  ["haneef.jpeg", "haneef"],
];

await mkdir("public/images/team", { recursive: true });
for (const [src, out] of team) {
  await sharp(`assets-src/team/${src}`)
    .resize(720, 900, { fit: "cover", position: "north" })
    .webp({ quality: 78 })
    .toFile(`public/images/team/${out}.webp`);
}
console.log("team photos optimised");
