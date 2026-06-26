/* =========================================================
   AgroLoc — Imagens das máquinas pesadas. Salva em assets/img/
   COMO RODAR:
     $env:GOOGLE_API_KEY="SUA_CHAVE"; node scripts/gerar-maquinas.mjs
   ========================================================= */
import fs from "node:fs";
import path from "node:path";

const KEY = process.env.GOOGLE_API_KEY;
if (!KEY) { console.error("❌ Falta GOOGLE_API_KEY"); process.exit(1); }
const MODEL = process.env.IMG_MODEL || "imagen-4.0-generate-001";
const OUT = path.resolve("assets/img");
fs.mkdirSync(OUT, { recursive: true });

const jobs = [
  { file:"retroescavadeira.png", aspect:"16:9",
    prompt:"Professional advertising photo of a yellow backhoe loader machine working at a construction site, digging soil with its rear bucket, clear sky, highly detailed, realistic, no text" },
  { file:"pa-carregadeira.png", aspect:"16:9",
    prompt:"Professional advertising photo of a large yellow wheel loader moving a pile of earth at a worksite, sunny day, highly detailed, realistic, no text" },
  { file:"escavadeira.png", aspect:"16:9",
    prompt:"Professional advertising photo of a yellow hydraulic crawler excavator digging at a construction site, long arm and bucket, highly detailed, realistic, no text" },
  { file:"mini-carregadeira.png", aspect:"16:9",
    prompt:"Professional advertising photo of a compact skid steer loader working on dirt at a site, modern machine, highly detailed, realistic, no text" },
  { file:"caminhao-pipa.png", aspect:"16:9",
    prompt:"Professional advertising photo of a water tank truck on a rural dirt road spraying water, sunny day, highly detailed, realistic, no text" },
  { file:"caminhao-munck.png", aspect:"16:9",
    prompt:"Professional advertising photo of a truck mounted with a hydraulic articulated crane lifting cargo, blue sky, highly detailed, realistic, no text" },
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
    console.log("✅"); return true;
  } catch (e) { console.log("❌ " + e.message); return false; }
}

console.log(`\n🏗️ Gerando ${jobs.length} imagens de máquinas com ${MODEL}\n`);
let ok = 0;
for (let i = 0; i < jobs.length; i++) if (await gerar(jobs[i], i)) ok++;
console.log(`\n🏁 Concluído: ${ok}/${jobs.length} imagens salvas em assets/img/\n`);
