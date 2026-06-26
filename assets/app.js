/* =========================================================
   AgroLoc — Locação de Tratores
   Script principal (catálogo, chat, animações, WhatsApp)
   =========================================================

   >>>>>>>>>>  CONFIGURAÇÃO — EDITE SÓ AQUI  <<<<<<<<<<
   Troque pelo SEU número de WhatsApp e dados da empresa.
   Número: código do país (55) + DDD + número, SÓ DÍGITOS.
   Exemplo (DDD 11): 5511988887777
*/
const CONFIG = {
  whatsapp: "5511999999999",        // <-- SEU WHATSAPP AQUI
  empresa:  "AgroLoc",
  cnpj:     "00.000.000/0001-00",   // <-- SEU CNPJ AQUI
  cidade:   "São Paulo - SP",
  email:    "contato@agroloc.com.br"
};
/* ========================================================= */

/* ----- Abre o WhatsApp com mensagem pronta ----- */
function abrirWhatsApp(mensagem){
  const txt = encodeURIComponent(mensagem || "Olá! Vim pelo site e gostaria de mais informações.");
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${txt}`, "_blank");
}

/* ===========================================================
   1) CATÁLOGO DE TRATORES
   Preço "por" já está 20% abaixo do "de" (referência mercado).
   Para editar valores: mude 'de' (mercado) e 'por' (seu preço).
   =========================================================== */
// Cada trator tem UMA marca, a COR oficial da marca e uma foto coerente.
// >>> Para usar a foto REAL do seu trator, troque o link em 'img'. <<<
const TRATORES = [
  {cv:50,  marca:"Massey Ferguson", modelo:"MF 4275", cor:"#d8232a", cabine:"Cabine aberta",               porte:"leve",  de:6000,  por:4800,  img:"assets/img/trator-50cv.png"},
  {cv:75,  marca:"New Holland",     modelo:"TT 3880", cor:"#0a4d9e", cabine:"Cabine aberta ou fechada",    porte:"leve",  de:7800,  por:6240,  img:"assets/img/trator-75cv.png"},
  {cv:90,  marca:"John Deere",      modelo:"5090E",   cor:"#367c2b", cabine:"Cabine fechada",              porte:"medio", de:9500,  por:7600,  img:"assets/img/trator-90cv.png"},
  {cv:100, marca:"Valtra",          modelo:"A104",    cor:"#b8002a", cabine:"Cabine gabinada c/ ar",       porte:"medio", de:11000, por:8800,  img:"assets/img/trator-100cv.png"},
  {cv:110, marca:"John Deere",      modelo:"6110J",   cor:"#367c2b", cabine:"Cabine gabinada c/ ar",       porte:"medio", de:12500, por:10000, img:"assets/img/trator-110cv.png"},
  {cv:125, marca:"Case IH",         modelo:"Farmall 125A", cor:"#c8102e", cabine:"Cabine gabinada c/ ar",  porte:"medio", de:14000, por:11200, img:"assets/img/trator-125cv.png"},
  {cv:135, marca:"New Holland",     modelo:"T7.135",  cor:"#0a4d9e", cabine:"Cabine gabinada c/ ar",       porte:"pesado",de:15500, por:12400, img:"assets/img/trator-135cv.png"},
  {cv:150, marca:"Valtra",          modelo:"BH154",   cor:"#b8002a", cabine:"Cabine gabinada c/ ar",       porte:"pesado",de:17000, por:13600, img:"assets/img/trator-150cv.png"},
  {cv:160, marca:"John Deere",      modelo:"6160J",   cor:"#367c2b", cabine:"Cabine gabinada c/ ar — 4x4", porte:"pesado",de:19000, por:15200, img:"assets/img/trator-160cv.png"},
  {cv:180, marca:"New Holland",     modelo:"T7.180",  cor:"#0a4d9e", cabine:"Cabine gabinada c/ ar — 4x4", porte:"pesado",de:21500, por:17200, img:"assets/img/trator-180cv.png"},
  {cv:200, marca:"Case IH",         modelo:"Puma 200", cor:"#c8102e", cabine:"Cabine gabinada c/ ar — 4x4",porte:"pesado",de:25000, por:20000, img:"assets/img/trator-200cv.png"},
  {cv:215, marca:"John Deere",      modelo:"6215R",   cor:"#367c2b", cabine:"Cabine gabinada c/ ar — 4x4", porte:"pesado",de:27500, por:22000, img:"assets/img/trator-215cv.png"},
];

const real = v => v.toLocaleString("pt-BR");

function renderTratores(filtro){
  const grid = document.getElementById("gridTratores");
  if(!grid) return;
  const lista = (filtro && filtro!=="todos") ? TRATORES.filter(t=>t.porte===filtro) : TRATORES;
  grid.innerHTML = lista.map((t,i)=>`
    <article class="card" data-reveal="zoom" data-delay="${(i%4)}">
      <div class="card-img">
        🚜
        <img src="${t.img}" alt="Trator ${t.marca} ${t.modelo} ${t.cv}cv"
             loading="lazy"
             onerror="this.style.display='none';this.parentNode.style.fontSize='5rem';">
        <span class="tag-cv">${t.cv} cv</span>
        <span class="tag-desc">-20%</span>
      </div>
      <div class="card-body">
        <span class="marca-badge" style="background:${t.cor}">${t.marca}</span>
        <h3>${t.marca} ${t.modelo}</h3>
        <div class="marcas">Trator Agrícola • ${t.cv}cv</div>
        <ul class="specs">
          <li>${t.cabine}</li>
          <li>Diária, mensal ou por hora</li>
          <li>Com ou sem operador</li>
        </ul>
        <div class="preco">
          <span class="de">De R$ ${real(t.de)}/mês</span>
          <span class="por">R$ ${real(t.por)}<small>/mês</small></span>
          <span class="economia">💰 Você economiza R$ ${real(t.de - t.por)}</span>
        </div>
        <button class="btn btn-alugar"
          onclick="abrirWhatsApp('Olá ${CONFIG.empresa}! Tenho interesse em ALUGAR o trator ${t.marca} ${t.modelo} (${t.cv}cv) por R$ ${real(t.por)}/mês. Pode me passar as condições e a disponibilidade?')">
          Alugar agora
        </button>
      </div>
    </article>
  `).join("");
  iniciarReveal();
}

/* ===========================================================
   1b) MÁQUINAS PESADAS (retroescavadeira, pá, escavadeira, etc.)
   Preço "por" já está 20% abaixo do "de".
   =========================================================== */
const MAQUINAS = [
  {nome:"Retroescavadeira",      marca:"JCB / Case",          cor:"#f6a600", img:"assets/img/retroescavadeira.png",  de:12000, por:9600,  specs:["Escava, carrega e abre valas","Ideal para obras e terraplanagem","Com ou sem operador"]},
  {nome:"Pá Carregadeira",        marca:"Caterpillar / Volvo", cor:"#f6a600", img:"assets/img/pa-carregadeira.png",   de:18000, por:14400, specs:["Carga e movimentação de material","Alta capacidade na concha","Com ou sem operador"]},
  {nome:"Escavadeira Hidráulica", marca:"Caterpillar / Doosan",cor:"#f6a600", img:"assets/img/escavadeira.png",       de:22000, por:17600, specs:["Escavação pesada e demolição","Esteira para terrenos difíceis","Com ou sem operador"]},
  {nome:"Mini Carregadeira",      marca:"Bobcat / Case",       cor:"#f6a600", img:"assets/img/mini-carregadeira.png", de:10000, por:8000,  specs:["Ágil em espaços apertados","Aceita diversos implementos","Com ou sem operador"]},
  {nome:"Caminhão Pipa",          marca:"Mercedes-Benz / Volvo",cor:"#1f6fb2",img:"assets/img/caminhao-pipa.png",     de:15000, por:12000, specs:["Transporte e aspersão de água","Umectação de vias e obras","Acompanha motorista"]},
  {nome:"Caminhão Munck",         marca:"Volvo / Scania",      cor:"#1f6fb2", img:"assets/img/caminhao-munck.png",    de:16000, por:12800, specs:["Içamento e transporte de cargas","Guindaste hidráulico articulado","Acompanha operador"]},
];

function renderMaquinas(){
  const grid = document.getElementById("gridMaquinas");
  if(!grid) return;
  grid.innerHTML = MAQUINAS.map((m,i)=>`
    <article class="card" data-reveal="zoom" data-delay="${i%4}">
      <div class="card-img">
        🏗️
        <img src="${m.img}" alt="${m.nome}" loading="lazy"
             onerror="this.style.display='none';this.parentNode.style.fontSize='5rem';">
        <span class="tag-desc">-20%</span>
      </div>
      <div class="card-body">
        <span class="marca-badge" style="background:${m.cor}">${m.marca}</span>
        <h3>${m.nome}</h3>
        <div class="marcas">Máquina pesada • locação</div>
        <ul class="specs">${m.specs.map(s=>`<li>${s}</li>`).join("")}</ul>
        <div class="preco">
          <span class="de">De R$ ${real(m.de)}/mês</span>
          <span class="por">R$ ${real(m.por)}<small>/mês</small></span>
          <span class="economia">💰 Você economiza R$ ${real(m.de - m.por)}</span>
        </div>
        <button class="btn btn-alugar"
          onclick="abrirWhatsApp('Olá ${CONFIG.empresa}! Tenho interesse em ALUGAR a ${m.nome} (R$ ${real(m.por)}/mês). Pode me passar as condições e a disponibilidade?')">
          Alugar agora
        </button>
      </div>
    </article>
  `).join("");
  iniciarReveal();
}

/* filtros do catálogo */
function initFiltros(){
  document.querySelectorAll(".filtro-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
      document.querySelectorAll(".filtro-btn").forEach(b=>b.classList.remove("ativo"));
      btn.classList.add("ativo");
      renderTratores(btn.dataset.filtro);
    });
  });
}

/* ===========================================================
   2) ANIMAÇÃO REVEAL ON SCROLL
   =========================================================== */
function iniciarReveal(){
  const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add("is-visible"); obs.unobserve(e.target); }
    });
  },{threshold:.12});
  els.forEach(el=>obs.observe(el));
}

/* ===========================================================
   3) CONTADORES (stats) animados
   =========================================================== */
function animarContadores(){
  const nums = document.querySelectorAll("[data-count]");
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target, alvo = +el.dataset.count, suf = el.dataset.suf||"";
      let n=0; const passo = Math.max(1, Math.ceil(alvo/60));
      const t = setInterval(()=>{ n+=passo; if(n>=alvo){n=alvo;clearInterval(t);} el.textContent = n.toLocaleString("pt-BR")+suf; },22);
      obs.unobserve(el);
    });
  },{threshold:.5});
  nums.forEach(n=>obs.observe(n));
}

/* ===========================================================
   4) HEADER shrink + menu mobile
   =========================================================== */
function initHeader(){
  const header = document.querySelector("header");
  window.addEventListener("scroll",()=>{ header.classList.toggle("shrink", window.scrollY>40); });
  const toggle = document.querySelector(".menu-toggle");
  const links = document.getElementById("navLinks");
  if(toggle) toggle.addEventListener("click",()=>links.classList.toggle("open"));
  links?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));
}

/* ===========================================================
   5) CHAT ONLINE (atendimento -> WhatsApp)
   =========================================================== */
function initChat(){
  const box = document.getElementById("chatBox");
  if(!box) return;
  const body = document.getElementById("chatBody");
  const input = document.getElementById("chatInput");

  window.toggleChat = (forcar)=>{
    const abrir = forcar!==undefined ? forcar : !box.classList.contains("open");
    box.classList.toggle("open", abrir);
    const badge = document.querySelector(".chat-btn .badge");
    if(abrir && badge) badge.style.display="none";
  };

  function add(texto, autor){
    const d = document.createElement("div");
    d.className = "msg "+autor;
    d.innerHTML = texto;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  window.chatRapido = (tipo)=>{
    const mapa = {
      precos: ["Quero ver os preços dos tratores 👀","Perfeito! Nossos preços já estão até 20% abaixo do mercado. Vou te chamar no WhatsApp para passar os valores e a disponibilidade. 🚜"],
      alugar: ["Quero alugar um trator","Ótima escolha! Me conta a potência (cv) e os dias de uso que eu já faço seu orçamento no WhatsApp. 👍"],
      duvida: ["Tenho uma dúvida","Pode perguntar! Para te responder na hora, vou te direcionar ao nosso atendente no WhatsApp. 💬"],
      operador:["Vocês alugam com operador?","Sim! Trabalhamos com ou sem operador. Te explico tudo no WhatsApp. 👷"]
    };
    const [u,b] = mapa[tipo];
    add(u,"user");
    setTimeout(()=>{ add(b,"bot");
      setTimeout(()=>abrirWhatsApp(`Olá ${CONFIG.empresa}! ${u}`),900);
    },500);
  };

  window.chatEnviar = ()=>{
    const v = input.value.trim();
    if(!v) return;
    add(v,"user"); input.value="";
    setTimeout(()=>{
      add("Obrigado! 🙌 Para agilizar seu atendimento, vou te encaminhar agora para o nosso WhatsApp.","bot");
      setTimeout(()=>abrirWhatsApp(`Olá ${CONFIG.empresa}! ${v}`),1100);
    },500);
  };

  input?.addEventListener("keydown",e=>{ if(e.key==="Enter") window.chatEnviar(); });
}

/* ===========================================================
   6) PREENCHE DADOS DA EMPRESA (CNPJ, etc.) no rodapé
   =========================================================== */
function preencherDados(){
  document.querySelectorAll("[data-empresa]").forEach(e=>e.textContent=CONFIG.empresa);
  document.querySelectorAll("[data-cnpj]").forEach(e=>e.textContent=CONFIG.cnpj);
  document.querySelectorAll("[data-cidade]").forEach(e=>e.textContent=CONFIG.cidade);
  document.querySelectorAll("[data-email]").forEach(e=>e.textContent=CONFIG.email);
  document.querySelectorAll("[data-ano]").forEach(e=>e.textContent="2026");
}

/* ----- inicialização ----- */
document.addEventListener("DOMContentLoaded",()=>{
  renderTratores("todos");
  renderMaquinas();
  initFiltros();
  initHeader();
  initChat();
  animarContadores();
  iniciarReveal();
  preencherDados();
});
