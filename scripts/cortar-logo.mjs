/* Recorta a margem branca em volta da logo para ela ficar maior. */
import * as JimpNS from "jimp";
import fs from "node:fs";

const Jimp = JimpNS.Jimp || JimpNS.default || JimpNS;
const SRC = "assets/img/logo.png";
const BACKUP = "assets/img/logo-original.png";

if (!fs.existsSync(BACKUP)) fs.copyFileSync(SRC, BACKUP); // guarda o original

const img = await Jimp.read(SRC);
const wBefore = img.bitmap.width, hBefore = img.bitmap.height;

if (typeof img.autocrop === "function") {
  img.autocrop({ tolerance: 0.02, cropSymmetric: false });
} else if (typeof img.autocropAsync === "function") {
  await img.autocropAsync();
}

const out = SRC;
if (typeof img.write === "function") await img.write(out);
else if (typeof img.writeAsync === "function") await img.writeAsync(out);

console.log(`✅ Logo recortada: ${wBefore}x${hBefore} -> ${img.bitmap.width}x${img.bitmap.height}`);
