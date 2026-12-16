# Portfólio iz code · Isaac

Dois projetos com a mesma identidade visual (verde `#3DFF8D` sobre grafite `#1C1F24`, do logo "iz"):

```
portfolio/
├── web/        Site (HTML + CSS + JS) com back-end Python/Flask, pronto para a Vercel
└── mobile/     App React Native (Expo) com o mesmo conteúdo
```

---

## 1. Site (web/)

```
web/
├── index.html        página principal
├── style.css         visual (cores, animações, responsivo)
├── script.js         interatividade + DADOS (skills, vídeos, projetos)
├── assets/           foto e logo
├── videos/           coloque aqui seus vídeos .mp4 (opcional)
├── api/index.py      back-end Flask (formulário de contato e /api/perfil)
├── requirements.txt  dependências Python
├── vercel.json       configuração da Vercel
└── .env.example      variáveis para o formulário enviar e-mail
```

### Rodar no seu computador
```bash
cd web
python -m venv .venv
# Windows: .venv\Scripts\activate   |  Mac/Linux: source .venv/bin/activate
pip install -r requirements.txt
python api/index.py
```
Abra http://localhost:5000

### Publicar na Vercel
**Opção A, pelo GitHub (recomendado):**
1. Crie um repositório no GitHub e envie a pasta `web/` (ela deve ser a raiz do repositório).
2. Em vercel.com › Add New › Project › importe o repositório.
3. Framework Preset: **Other**. Clique em **Deploy**.

**Opção B, pelo terminal:**
```bash
npm i -g vercel
cd web
vercel        # prévia
vercel --prod # produção
```

### Receber as mensagens do formulário
Cada mensagem enviada pelo site chega por **e-mail**, **Telegram** e/ou **WhatsApp** (e sempre fica também em Vercel › Logs).

**E-mail (Gmail):**
1. Ative a verificação em 2 etapas na sua conta Google.
2. Gere uma senha de app em https://myaccount.google.com/apppasswords
3. Preencha `SMTP_USER`, `SMTP_PASS` (a senha de app) e `CONTACT_TO`.

**Telegram (aviso na hora no celular):**
1. No Telegram, fale com **@BotFather**, envie `/newbot` e copie o token → `TELEGRAM_BOT_TOKEN`.
2. Mande um "oi" para o seu bot novo.
3. Abra `https://api.telegram.org/botSEU_TOKEN/getUpdates` e copie o número em `"chat":{"id": ...}` → `TELEGRAM_CHAT_ID`.

**WhatsApp (CallMeBot, grátis para uso pessoal):**
1. Abra https://www.callmebot.com/blog/free-api-whatsapp-messages/ e salve nos seus contatos o número que aparece lá.
2. Mande para esse contato, pelo WhatsApp, a mensagem: `I allow callmebot to send me messages`
3. Você recebe a sua **apikey**. Preencha `WHATSAPP_PHONE` (ex.: 5585999999999) e `WHATSAPP_APIKEY`.
Se o cliente deixar um telefone no formulário, a mensagem já vem com um link para responder no WhatsApp.

**Onde colocar:**
- Local: copie `.env.example` para `.env` dentro de `web/` e preencha (o `.env` não vai para o GitHub).
- Vercel: Project › Settings › Environment Variables, cadastre as mesmas variáveis e faça um novo deploy.

### Adicionar os vídeos editados
Abra `script.js` e preencha a lista `VIDEOS`:
```js
const VIDEOS = [
  { titulo: "Reels para cliente", descricao: "Instagram", instagram: "https://www.instagram.com/reel/CODIGO/" },
  { titulo: "Vídeo institucional", descricao: "YouTube", youtube: "ID_DO_VIDEO", formato: "horizontal" },
  { titulo: "Edição curta", descricao: "Reels", src: "videos/video1.mp4" },
];
```
Arquivos .mp4 devem ser leves (até ~20 MB). Para vídeos grandes, prefira YouTube ou Instagram.

### Usar no Instagram e no currículo
Depois do deploy, coloque a URL (ex.: `https://izcode.vercel.app`) no campo "Site" da bio
do @izac.rl e do @izaccode, e no topo do currículo junto com seus contatos.
Dica: em Vercel › Settings › Domains você pode trocar o nome para algo como `izcode.vercel.app`.

---

## 2. App mobile (mobile/)

```
mobile/
├── App.js          telas e componentes
├── src/data.js     TODOS os textos, skills, projetos, vídeos e a URL da API
├── assets/         foto, logo e ícone
├── app.json        nome, ícone e cores do app
└── package.json    Expo SDK 58
```

### Rodar
```bash
cd mobile
npm install
npx expo start
```
Escaneie o QR code com o app **Expo Go** no celular.

### Ligar o formulário ao Flask
Depois do deploy do site, edite `src/data.js`:
```js
export const API_URL = "https://SEU-PROJETO.vercel.app";
```

### Gerar APK / publicar
```bash
npm i -g eas-cli
eas login
eas build -p android --profile preview   # gera APK para instalar e mostrar a clientes
```
