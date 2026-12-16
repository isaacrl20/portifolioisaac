/* =========================================================
   Portfólio Isaac · iz code
   ========================================================= */

/* ---------- 1. DADOS (edite aqui) ---------- */
const WHATSAPP = "5586988570543";
const WHATSAPP_MSG = "Olá, Isaac! Vi seu portfólio e quero conversar sobre um projeto.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

// Todos os links marcados com data-wa (topo, flutuante e contato) abrem o WhatsApp em nova aba
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = WHATSAPP_URL;
  a.target = "_blank";
  a.rel = "noopener";
});

const SKILLS = [
  { nome: "Python", ico: "Py", cat: "dev", nivel: 92, desc: "Automação, bots, scripts e IA" },
  { nome: "JavaScript", ico: "JS", cat: "web", nivel: 85, desc: "Interatividade e front-end" },
  { nome: "React Native", ico: "RN", cat: "web", nivel: 80, desc: "Apps mobile Android e iOS" },
  { nome: "HTML & CSS", ico: "</>", cat: "web", nivel: 90, desc: "Sites responsivos e modernos" },
  { nome: "Flask", ico: "Fl", cat: "dev", nivel: 85, desc: "APIs e back-ends leves" },
  { nome: "Django", ico: "Dj", cat: "dev", nivel: 75, desc: "Sistemas web completos" },
  { nome: "C", ico: "C", cat: "dev", nivel: 70, desc: "Lógica e base da computação" },
  { nome: "SQL", ico: "SQL", cat: "dados", nivel: 82, desc: "Bancos de dados e consultas" },
  { nome: "Power BI", ico: "BI", cat: "dados", nivel: 80, desc: "Dashboards e indicadores" },
  { nome: "Excel", ico: "XL", cat: "dados", nivel: 88, desc: "Planilhas, fórmulas e relatórios" },
  { nome: "Inteligência Artificial", ico: "IA", cat: "dev", nivel: 85, desc: "Experiência profissional com IA" },
  { nome: "Automação de Sites", ico: "⚙", cat: "dev", nivel: 93, desc: "Robôs que trabalham por você" },
];

/* VÍDEOS EDITADOS
  Para adicionar um vídeo, inclua um objeto na lista abaixo:
  - arquivo local:  { titulo: "Meu vídeo", descricao: "Reels", src: "/video" }
- YouTube:        { titulo: "Meu vídeo", descricao: "YouTube", youtube: "ID_DO_VIDEO", formato: "horizontal" }
  - Instagram Reel: { titulo: "Reel", descricao: "Instagram", instagram: "https://www.instagram.com/reel/CODIGO/" }
   formato: "vertical" (padrão, 9:16) ou "horizontal" (16:9)                                        */
const VIDEOS = [
  { titulo: "Alimentos compensatórios", descricao: "Reels", instagram: "https://www.instagram.com/reel/DgbgfHQxEhD/" },
  { titulo: "Edição dinâmica", descricao: "Reels", instagram: "https://www.instagram.com/reel/Dgbf9sdRDVO/" },,
];

const PROJETOS = [
  { nome: "Controle Financeiro", url: "https://financas-iota-amber.vercel.app" },
  { nome: "Site para Igrejas", url: "https://oracaoidm-fwih.vercel.app/" },
];

/* ---------- 2. EFEITO DE DIGITAÇÃO ---------- */
(function typed() {
  const el = document.querySelector(".typed");
  if (!el) return;
  const words = JSON.parse(el.dataset.words);
  let w = 0, i = 0, del = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!del && i < word.length) i++;
    else if (del && i > 0) i--;
    else if (!del) { del = true; return setTimeout(tick, 1600); }
    else { del = false; w = (w + 1) % words.length; }
    setTimeout(tick, del ? 35 : 70);
  })();
})();

/* ---------- 3. FUNDO ANIMADO (rede de pontos) ---------- */
(function bg() {
  const c = document.getElementById("bg");
  const ctx = c.getContext("2d");
  let pts = [];
  const resize = () => {
    c.width = innerWidth; c.height = innerHeight;
    const n = Math.min(70, Math.floor((innerWidth * innerHeight) / 22000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    }));
  };
  resize(); addEventListener("resize", resize);
  (function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > c.width) p.vx *= -1;
      if (p.y < 0 || p.y > c.height) p.vy *= -1;
      ctx.fillStyle = "rgba(61,255,141,0.55)";
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    for (let a = 0; a < pts.length; a++)
      for (let b = a + 1; b < pts.length; b++) {
        const d = Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(61,255,141,${0.12 * (1 - d / 130)})`;
          ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke();
        }
      }
    requestAnimationFrame(draw);
  })();
})();

/* ---------- 4. BRILHO QUE SEGUE O MOUSE + FOTO 3D ---------- */
const glow = document.querySelector(".cursor-glow");
addEventListener("mousemove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

const tilt = document.getElementById("tilt");
const frame = tilt.querySelector(".photo-frame");
tilt.addEventListener("mousemove", (e) => {
  const r = frame.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  frame.style.transform = `rotateY(${(x - 0.5) * 16}deg) rotateX(${(0.5 - y) * 16}deg)`;
  frame.style.setProperty("--sx", x * 100 + "%"); frame.style.setProperty("--sy", y * 100 + "%");
});
tilt.addEventListener("mouseleave", () => { frame.style.transform = ""; });

/* ---------- 5. MENU / NAV ---------- */
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 20));
const navLinks = document.querySelector(".nav nav");
document.querySelector(".menu-toggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* ---------- 6. ABAS "SOBRE" ---------- */
document.querySelectorAll(".about-tabs button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".about-tabs button").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  })
);

/* ---------- 7. SKILLS ---------- */
const grid = document.getElementById("skills-grid");
grid.innerHTML = SKILLS.map((s) => `
  <div class="skill reveal" data-cat="${s.cat}">
    <div class="ico">${s.ico.replace("<", "&lt;").replace(">", "&gt;")}</div>
    <h5>${s.nome}</h5><p>${s.desc}</p>
    <div class="bar"><i data-w="${s.nivel}"></i></div>
  </div>`).join("");
document.querySelectorAll(".filters button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    grid.querySelectorAll(".skill").forEach((el) => el.classList.toggle("hide", f !== "all" && el.dataset.cat !== f));
  })
);

/* ---------- 8. VÍDEOS ---------- */
const vg = document.getElementById("videos-grid");
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
if (VIDEOS.length === 0) {
  vg.innerHTML = [1, 2,].map((n) => `
    <div class="video-card reveal">
      <div class="video-placeholder"><div><div class="play">▶</div><b>Vídeo ${n}</b><br><small>Em breve</small></div></div>
    </div>`).join("");
} else {
  vg.innerHTML = VIDEOS.map((v) => {
    const land = v.formato === "horizontal" ? " landscape" : "";
    let media = "";
    if (v.youtube) media = `<iframe src="https://www.youtube.com/embed/${esc(v.youtube)}" allowfullscreen loading="lazy" title="${esc(v.titulo)}"></iframe>`;
    else if (v.instagram) media = `<iframe src="${esc(v.instagram.replace(/\/?$/, "/"))}embed" loading="lazy" title="${esc(v.titulo)}"></iframe>`;
    else media = `<video src="${esc(v.src)}" controls preload="metadata" playsinline></video>`;
    return `<div class="video-card reveal${land}">${media}<div class="v-info"><b>${esc(v.titulo)}</b><small>${esc(v.descricao || "")}</small></div></div>`;
  }).join("");
}

/* ---------- 9. TERMINAL INTERATIVO ---------- */
const term = document.getElementById("term-body");
const COMMANDS = {
  help: () => "Comandos: whoami, formacao, skills, projetos, contato, instagram, clear",
  whoami: () => "Isaac · criador do iz code\nDesenvolvedor com experiência profissional em IA\nEspecialista em automação de sites",
  formacao: () => "Licenciatura em Computação, 7º período",
  skills: () => SKILLS.map((s) => "• " + s.nome).join("\n"),
  projetos: () => PROJETOS.map((p) => `• ${p.nome}: <a href="${p.url}" target="_blank" rel="noopener">${p.url}</a>`).join("\n"),
  contato: () => 'Role até o formulário ou chame no Instagram <a href="https://instagram.com/izaccode" target="_blank" rel="noopener">@izaccode</a>',
  instagram: () => '<a href="https://instagram.com/izac.rl" target="_blank" rel="noopener">@izac.rl</a>  ·  <a href="https://instagram.com/izaccode" target="_blank" rel="noopener">@izaccode</a>',
  sudo: () => "Permissão negada. Mas você pode me contratar 😉",
};
function run(cmd) {
  cmd = cmd.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === "clear") { term.innerHTML = ""; return; }
  const out = COMMANDS[cmd] ? COMMANDS[cmd]() : `comando não encontrado: ${esc(cmd)}. Digite help`;
  term.insertAdjacentHTML("beforeend", `<div class="cmd">$ ${esc(cmd)}</div><div class="out">${out}</div>`);
  term.scrollTop = term.scrollHeight;
}
document.getElementById("term-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const i = document.getElementById("term-in"); run(i.value); i.value = "";
});
document.querySelectorAll(".term-hints button").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));
let termStarted = false;
function bootTerminal() {
  if (termStarted) return; termStarted = true;
  ["whoami", "formacao"].forEach((c, k) => setTimeout(() => run(c), 400 + k * 900));
}

/* ---------- 10. ANIMAÇÕES AO ROLAR ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("visible");
    el.querySelectorAll?.(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
    if (el.classList.contains("terminal")) bootTerminal();
    el.querySelectorAll?.("[data-count]").forEach(countUp);
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count; let n = 0;
  const t = setInterval(() => { el.textContent = ++n; if (n >= end) clearInterval(t); }, 90);
}

/* ---------- 11. FORMULÁRIO DE CONTATO (Flask /api/contato) ---------- */
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "form-status"; status.textContent = "Enviando...";
  const data = Object.fromEntries(new FormData(form));
  try {
    const r = await fetch("/api/contato", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.erro || "Erro ao enviar");
    status.className = "form-status ok"; status.textContent = j.mensagem;
    form.reset();
  } catch (err) {
    status.className = "form-status err";
    status.textContent = "Não foi possível enviar agora. Me chame no Instagram @izaccode.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
