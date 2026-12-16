// =============== EDITE SEUS DADOS AQUI ===============

// Depois de publicar o site na Vercel, troque pela sua URL (ex.: https://izcode.vercel.app)
export const API_URL = "https://SEU-PROJETO.vercel.app";

// WhatsApp para os clientes falarem comigo (só números: país + DDD + número)
export const WHATSAPP = "5586988570543";
export const WHATSAPP_MSG = "Olá, Isaac! Vi seu portfólio e quero conversar sobre um projeto.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

export const PERFIL = {
  nome: "Isaac",
  marca: "iz code",
  frases: [
    "Desenvolvedor com IA",
    "Especialista em automação de sites",
    "Python · React Native · Flask",
    "Estudante de Computação",
  ],
  resumo:
    "Transformo processos manuais em sistemas automáticos e crio sites e apps que resolvem problemas reais, com Inteligência Artificial no centro do que faço.",
  instagram: [
    { user: "@izac.rl", url: "https://instagram.com/izac.rl", label: "Pessoal" },
    { user: "@izaccode", url: "https://instagram.com/izaccode", label: "Profissional" },
  ],
};

export const SOBRE = {
  "Quem sou":
    "Sou o Isaac, criador do iz code. Gosto de pegar tarefas repetitivas e transformá-las em automações inteligentes que economizam tempo e dinheiro. Desenvolvo sites, aplicativos mobile, dashboards e robôs de automação.",
  Formação:
    "Licenciatura em Computação, cursando o 7º período. Uma formação que une tecnologia e didática: além de programar, sei explicar soluções de forma clara para clientes e equipes.",
  Experiência:
    "• Experiência profissional com Inteligência Artificial\n• Especialista em automação de sites\n• Sites publicados em produção na Vercel\n• Dashboards com Power BI, Excel e SQL",
};

export const SKILLS = [
  { nome: "Python", ico: "Py", cat: "Dev", nivel: 92 },
  { nome: "JavaScript", ico: "JS", cat: "Web", nivel: 85 },
  { nome: "React Native", ico: "RN", cat: "Web", nivel: 80 },
  { nome: "HTML & CSS", ico: "</>", cat: "Web", nivel: 90 },
  { nome: "Flask", ico: "Fl", cat: "Dev", nivel: 85 },
  { nome: "Django", ico: "Dj", cat: "Dev", nivel: 75 },
  { nome: "C", ico: "C", cat: "Dev", nivel: 70 },
  { nome: "SQL", ico: "SQL", cat: "Dados", nivel: 82 },
  { nome: "Power BI", ico: "BI", cat: "Dados", nivel: 80 },
  { nome: "Excel", ico: "XL", cat: "Dados", nivel: 88 },
  { nome: "Inteligência Artificial", ico: "IA", cat: "Dev", nivel: 85 },
  { nome: "Automação de Sites", ico: "⚙", cat: "Dev", nivel: 93 },
];

export const PROJETOS = [
  {
    nome: "Controle Financeiro",
    tag: "Finanças",
    desc: "Organize receitas, despesas e saldo de forma simples e visual.",
    url: "https://financas-iota-amber.vercel.app",
  },
  {
    nome: "Site para Igrejas",
    tag: "Igrejas",
    desc: "Plataforma com espaço de oração e comunicação com a comunidade.",
    url: "https://oracaoidm-fwih.vercel.app/",
  },
];

// VÍDEOS EDITADOS: adicione aqui quando tiver os links
// Ex.: { titulo: "Reels cliente X", descricao: "Instagram", url: "https://www.instagram.com/reel/CODIGO/" }
//      { titulo: "Vídeo YouTube", descricao: "YouTube", url: "https://youtu.be/ID" }
export const VIDEOS = [];
