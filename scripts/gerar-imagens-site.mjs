/* =========================================================
   AgroLoc — Imagens decorativas do site (fundos, quem somos, equipe)
   Todas focadas em TRATORES. Salva em assets/img/
   COMO RODAR:
     $env:GOOGLE_API_KEY="SUA_CHAVE"; node scripts/gerar-imagens-site.mjs
   ========================================================= */

import fs from "node:fs";
import path from "node:path";

const KEY = process.env.GOOGLE_API_KEY;
if (!KEY) { console.error('❌ Falta GOOGLE_API_KEY'); process.exit(1); }

const MODEL = process.env.IMG_MODEL || "imagen-4.0-generate-001";
const OUT = path.resolve("assets/img");
fs.mkdirSync(OUT, { recursive: true });

const jobs = [
  { file:"hero-bg.png", aspect:"16:9",
    prompt:"Cinematic wide advertising photo of a modern agricultural tractor working in a large Brazilian farm field at golden sunset, dramatic warm light, dust in the air, highly detailed, professional photography, no text" },
  { file:"pagehero-bg.png", aspect:"16:9",
    prompt:"Wide panoramic professional photo of several modern agricultural tractors lined up on a farm, blue sky, green fields, fleet of tractors, professional advertising photography, no text" },
  { file:"implementos-bg.png", aspect:"16:9",
    prompt:"Professional photo of an agricultural tractor pulling a disc harrow implement, plowing rich brown soil in a farm field, action shot, golden hour, highly detailed, no text" },
  { file:"cta-bg.png", aspect:"16:9",
    prompt:"Modern green and red agricultural tractors working together in a vast farm field under a beautiful sky, inviting professional advertising photo, cinematic, no text" },
  { file:"quem-somos-1.png", aspect:"3:4",
    prompt:"Vertical professional photo of a powerful modern agricultural tractor parked on a Brazilian farm at golden hour, side view, clean and well maintained, advertising quality, no text" },
  { file:"quem-somos-2.png", aspect:"1:1",
    prompt:"Close-up detail photo of a large agricultural tractor tire and green bodywork, rugged, professional product photography, shallow depth of field, no text" },
  { file:"quem-somos-3.png", aspect:"1:1",
    prompt:"Agricultural tractor driving through a green crop field, front three-quarter view, sunny day, professional photo, no text" },
  { file:"sobre-1.png", aspect:"4:3",
    prompt:"Beautiful photo of an agricultural tractor on a farm at sunset, warm golden light, fields in the background, cinematic professional photography, no text" },
  { file:"sobre-2.png", aspect:"4:3",
    prompt:"Agricultural tractor plowing dark fertile soil with an implement, dynamic side action shot, clods of earth, professional photo, no text" },
  { file:"operador-1.png", aspect:"3:4",
    prompt:"Portrait of a friendly Brazilian male farm tractor operator in his 40s wearing a cap and work shirt, standing in front of a tractor, natural daylight, professional corporate photo, no text" },
  { file:"operador-2.png", aspect:"3:4",
    prompt:"Portrait of a confident Brazilian male agricultural operations manager in his 30s wearing a polo shirt, tractors blurred in the background, professional corporate headshot, no text" },
  { file:"operador-3.png", aspect:"3:4",
    prompt:"Portrait of a friendly Brazilian woman customer service agent in her 30s wearing a company shirt, smiling, agricultural office background, professional corporate photo, no text" },
  { file:"operador-4.png", aspect:"3:4",
    prompt:"Portrait of an experienced Brazilian male mechanic in work overalls standing next to a tractor engine, holding a wrench, professional corporate photo, no text" },
];

const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:predict?key=${KEY}`;

async function gerar(job, i) {
  process.stdout.write(`🎨 (${i + 1}/${jobs.length}) ${job.file} ... `);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ instances:[{prompt:job.prompt}], parameters:{sampleCount:1, aspectRatio:job.aspect} }),
    });
    const data = await res.json();
    if (!res.ok) { console.log("❌ " + (data.error?.message || res.status)); return false; }
    const b64 = data.predictions?.[0]?.bytesBase64Encoded;
    if (!b64) { console.log("❌ sem imagem"); return false; }
    fs.writeFileSync(path.join(OUT, job.file), Buffer.from(b64, "base64"));
    console.log("✅");
    return true;
  } catch (e) { console.log("❌ " + e.message); return false; }
}

console.log(`\n🚜 Gerando ${jobs.length} imagens do site com ${MODEL}\n`);
let ok = 0;
for (let i = 0; i < jobs.length; i++) if (await gerar(jobs[i], i)) ok++;
console.log(`\n🏁 Concluído: ${ok}/${jobs.length} imagens salvas em assets/img/\n`);
