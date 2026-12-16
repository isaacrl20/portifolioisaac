"""
Back-end Flask do portfólio iz code.

Na Vercel, este arquivo vira uma Serverless Function (rota /api/*).
Localmente:  python api/index.py   ->  http://localhost:5000
"""
import json
import os
import re
import smtplib
import urllib.parse
import urllib.request
from email.message import EmailMessage
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

ROOT = Path(__file__).resolve().parent.parent  # pasta web/

try:  # carrega o arquivo web/.env quando roda localmente
    from dotenv import load_dotenv
    load_dotenv(ROOT / ".env")
except ImportError:
    pass

app = Flask(__name__, static_folder=None)

EMAIL_RE = re.compile(r"[^@\s]+@[^@\s]+\.[^@\s]+")


@app.after_request
def cors(resp):
    # Permite que o app React Native (e outros front-ends) usem a API
    resp.headers["Access-Control-Allow-Origin"] = os.getenv("CORS_ORIGIN", "*")
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return resp


@app.get("/api/health")
def health():
    return jsonify(status="ok", servico="portfolio-izcode")


@app.get("/api/perfil")
def perfil():
    """Dados do portfólio em JSON (usado pelo app mobile, se quiser)."""
    return jsonify(
        nome="Isaac",
        marca="iz code",
        formacao="Licenciatura em Computação - 7º período",
        resumo="Experiência profissional com IA e especialista em automação de sites.",
        instagram=["@izac.rl", "@izaccode"],
        skills=["Python", "React Native", "HTML", "JavaScript", "C", "Flask",
                "Django", "Power BI", "Excel", "SQL"],
        projetos=[
            {"nome": "Controle Financeiro", "url": "https://financas-iota-amber.vercel.app"},
            {"nome": "Site para Igrejas", "url": "https://oracaoidm-fwih.vercel.app/"},
        ],
    )


def enviar_email(dados: dict) -> bool:
    """Envia o contato por e-mail se as variáveis SMTP estiverem configuradas."""
    host = os.getenv("SMTP_HOST")
    user = os.getenv("SMTP_USER")
    password = os.getenv("SMTP_PASS")
    destino = os.getenv("CONTACT_TO", user)
    if not (host and user and password and destino):
        return False

    msg = EmailMessage()
    msg["Subject"] = f"[Portfólio] {dados['tipo']} - {dados['nome']}"
    msg["From"] = user
    msg["To"] = destino
    if EMAIL_RE.fullmatch(dados["contato"]):
        msg["Reply-To"] = dados["contato"]
    msg.set_content(
        f"Nome: {dados['nome']}\nContato: {dados['contato']}\n"
        f"Tipo: {dados['tipo']}\n\nMensagem:\n{dados['mensagem']}"
    )
    with smtplib.SMTP(host, int(os.getenv("SMTP_PORT", "587")), timeout=10) as s:
        s.starttls()
        s.login(user, password)
        s.send_message(msg)
    return True


def enviar_telegram(dados: dict) -> bool:
    """Manda o contato para o seu Telegram se o bot estiver configurado."""
    token = os.getenv("TELEGRAM_BOT_TOKEN")
    chat_id = os.getenv("TELEGRAM_CHAT_ID")
    if not (token and chat_id):
        return False
    texto = (
        "📩 Nova mensagem do portfólio\n\n"
        f"👤 {dados['nome']}\n📞 {dados['contato']}\n🧩 {dados['tipo']}\n\n{dados['mensagem']}"
    )
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/sendMessage",
        data=json.dumps({"chat_id": chat_id, "text": texto}).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=10) as r:
        return r.status == 200


def enviar_whatsapp(dados: dict) -> bool:
    """Manda o contato para o SEU WhatsApp via CallMeBot (grátis, uso pessoal)."""
    phone = os.getenv("WHATSAPP_PHONE")      # ex.: 5585999999999
    apikey = os.getenv("WHATSAPP_APIKEY")    # chave que o CallMeBot te envia
    if not (phone and apikey):
        return False
    texto = (
        "*Nova mensagem do portfólio*\n\n"
        f"Nome: {dados['nome']}\nContato: {dados['contato']}\nTipo: {dados['tipo']}\n\n{dados['mensagem']}"
    )
    numero = re.sub(r"\D", "", dados["contato"])
    if 10 <= len(numero) <= 13:  # se o cliente deixou telefone, já manda o link para responder
        texto += f"\n\nResponder: https://wa.me/{numero if numero.startswith('55') else '55' + numero}"
    url = "https://api.callmebot.com/whatsapp.php?" + urllib.parse.urlencode(
        {"phone": phone, "text": texto, "apikey": apikey}
    )
    with urllib.request.urlopen(url, timeout=15) as r:
        return r.status == 200


@app.route("/api/contato", methods=["POST", "OPTIONS"])
def contato():
    if request.method == "OPTIONS":
        return "", 204

    body = request.get_json(silent=True) or request.form.to_dict()
    if body.get("website"):  # campo-armadilha anti-spam
        return jsonify(mensagem="Mensagem enviada!"), 200

    dados = {
        "nome": str(body.get("nome", "")).strip()[:80],
        "contato": str(body.get("contato", "")).strip()[:120],
        "tipo": str(body.get("tipo", "Outro")).strip()[:60],
        "mensagem": str(body.get("mensagem", "")).strip()[:2000],
    }
    if not dados["nome"] or not dados["contato"] or len(dados["mensagem"]) < 5:
        return jsonify(erro="Preencha nome, contato e uma mensagem."), 400

    entregue = False
    for canal, func in (("e-mail", enviar_email), ("telegram", enviar_telegram), ("whatsapp", enviar_whatsapp)):
        try:
            entregue = func(dados) or entregue
        except Exception as exc:  # noqa: BLE001
            app.logger.error("Falha ao enviar por %s: %s", canal, exc)

    # Sempre registra no log (terminal local ou Vercel > Logs) como cópia de segurança
    app.logger.warning("Novo contato: %s", dados)
    if not entregue and (os.getenv("SMTP_HOST") or os.getenv("TELEGRAM_BOT_TOKEN") or os.getenv("WHATSAPP_APIKEY")):
        return jsonify(erro="Falha ao enviar. Tente pelo Instagram @izaccode."), 502

    return jsonify(mensagem=f"Obrigado, {dados['nome']}! Recebi sua mensagem e respondo em breve.")


# ---------- Apenas para rodar localmente (na Vercel os arquivos estáticos são servidos direto) ----------
@app.get("/")
def home():
    return send_from_directory(ROOT, "index.html")


@app.get("/<path:arquivo>")
def estaticos(arquivo):
    return send_from_directory(ROOT, arquivo)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
