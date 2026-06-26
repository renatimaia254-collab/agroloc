/* =========================================================
   AgroLoc — Gerador de imagens por IA (OpenAI Images API)
   Gera a logo + uma foto para cada trator do catálogo
   e salva tudo em  assets/img/
   ---------------------------------------------------------
   COMO RODAR (no terminal do VS Code, na pasta do site):
     $env:OPENAI_API_KEY="SUA_CHAVE";  node scripts/gerar-imagens.mjs
   ========================================================= */

import fs from "node:fs";
import path from "node:path";

const KEY = process.env.OPENAI_API_KEY;
if (!KEY) {
  console.error("❌ Falta a chave. Rode:  $env:OPENAI_API_KEY=\"sua_chave\"; node scripts/gerar-imagens.mjs");
  process.exit(1);
}

const MODEL = process.env.IMG_MODEL || "gpt-image-1"; // modelos da conta: gpt-image-1, gpt-image-1.5, gpt-image-2
const SIZE_PAISAGEM = "1536x1024"; // formato aceito pelo gpt-image (paisagem)
const OUT = path.resolve("assets/img");
fs.mkdirSync(OUT, { recursive: true });

// ----- catálogo (precisa bater com o app.js) -----
const TRATORES = [
  { cv:50,  marca:"Massey Ferguson", modelo:"MF 4275", cor:"vermelho",          cabine:"cabine aberta" },
  { cv:75,  marca:"New Holland",     modelo:"TT 3880",  cor:"azul",              cabine:"cabine semifechada" },
  { cv:90,  marca:"John Deere",      modelo:"5090E",    cor:"verde com rodas amarelas", cabine:"cabine fechada" },
  { cv:100, marca:"Valtra",          modelo:"A104",     cor:"vermelho metálico", cabine:"cabine com ar condicionado" },
  { cv:110, marca:"John Deere",      modelo:"6110J",    cor:"verde com rodas amarelas", cabine:"cabine com ar condicionado" },
  { cv:125, marca:"Case IH",         modelo:"Farmall 125A", cor:"vermelho",      cabine:"cabine com ar condicionado" },
  { cv:135, marca:"New Holland",     modelo:"T7.135",   cor:"azul",              cabine:"cabine com ar condicionado" },
  { cv:150, marca:"Valtra",          modelo:"BH154",    cor:"vermelho metálico", cabine:"cabine com ar condicionado" },
  { cv:160, marca:"John Deere",      modelo:"6160J",    cor:"verde com rodas amarelas", cabine:"cabine 4x4 com ar" },
  { cv:180, marca:"New Holland",     modelo:"T7.180",   cor:"azul",              cabine:"cabine 4x4 com ar" },
  { cv:200, marca:"Case IH",         modelo:"Puma 200", cor:"vermelho",          cabine:"cabine 4x4 com ar" },
  { cv:215, marca:"John Deere",      modelo:"6215R",    cor:"verde com rodas amarelas", cabine:"cabine 4x4 com ar" },
];

// ----- lista de imagens a gerar -----
const jobs = [
  {
    file: "logo.png",
    size: "1024x1024",
    prompt: "Logotipo profissional e premium para empresa de locação de tratores chamada AgroLoc. " +
      "Emblema corporativo moderno e minimalista com a silhueta elegante de um trator agrícola, " +
      "cores verde escuro e amarelo dourado, fundo branco limpo, design vetorial sofisticado, " +
      "alta qualidade, estilo marca profissional. Sem texto, apenas o símbolo."
  },
  ...TRATORES.map(t => ({
    file: `trator-${t.cv}cv.png`,
    size: SIZE_PAISAGEM,
    prompt:
      `Fotografia publicitária profissional, realista e em altíssima resolução de um trator agrícola ` +
      `${t.marca} ${t.modelo} na cor ${t.cor}, ${t.cabine}, de ${t.cv} cavalos de potência, ` +
      `trabalhando em um campo de fazenda no Brasil, plantação ao fundo, luz natural dourada do fim de tarde, ` +
      `fotorrealista, nítido, qualidade de catálogo, sem texto e sem marca d'água.`
  })),
];

async function gerar(job, i) {
  process.stdout.write(`🎨 (${i + 1}/${jobs.length}) ${job.file} ... `);
  try {
    const body = { model: MODEL, prompt: job.prompt, size: job.size, n: 1 };

    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) { console.log("❌ " + (data.error?.message || res.status)); return false; }

    const item = data.data[0];
    let buffer;
    if (item.b64_json) {
      buffer = Buffer.from(item.b64_json, "base64");
    } else if (item.url) {
      const imgRes = await fetch(item.url);
      buffer = Buffer.from(await imgRes.arrayBuffer());
    } else {
      console.log("❌ resposta sem imagem");
      return false;
    }
    fs.writeFileSync(path.join(OUT, job.file), buffer);
    console.log("✅");
    return true;
  } catch (e) {
    console.log("❌ " + e.message);
    return false;
  }
}

console.log(`\n🚜 Gerando ${jobs.length} imagens com ${MODEL} em ${OUT}\n`);
let ok = 0;
for (let i = 0; i < jobs.length; i++) {
  if (await gerar(jobs[i], i)) ok++;
}
console.log(`\n🏁 Concluído: ${ok}/${jobs.length} imagens salvas em assets/img/\n`);
