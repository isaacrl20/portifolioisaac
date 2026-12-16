import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { API_URL, PERFIL, PROJETOS, SKILLS, SOBRE, VIDEOS, WHATSAPP_URL } from "./src/data";

const C = {
  bg: "#1C1F24",
  card: "#262A31",
  dark: "#15171B",
  line: "#333842",
  green: "#3DFF8D",
  greenDim: "rgba(61,255,141,0.14)",
  text: "#E9EEF2",
  muted: "#9AA3AD",
};
const MONO = Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" });
const abrir = (url) => Linking.openURL(url).catch(() => {});
const abrirWhatsApp = () => abrir(WHATSAPP_URL);

/* ---------- Componentes reutilizáveis ---------- */
function FadeIn({ children, delay = 0, style }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 700, delay, useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.View
      style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }]}
    >
      {children}
    </Animated.View>
  );
}

function Titulo({ n, children }) {
  return (
    <View style={s.tituloRow}>
      <Text style={s.tituloNum}>{n}.</Text>
      <Text style={s.titulo}>{children}</Text>
      <View style={s.tituloLinha} />
    </View>
  );
}

function Botao({ children, onPress, ghost, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [s.btn, ghost && s.btnGhost, pressed && { transform: [{ scale: 0.96 }] }, style]}
    >
      <Text style={[s.btnTxt, ghost && { color: C.green }]}>{children}</Text>
    </Pressable>
  );
}

function Chip({ ativo, children, onPress }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, ativo && s.chipAtivo]}>
      <Text style={[s.chipTxt, ativo && { color: C.green }]}>{children}</Text>
    </Pressable>
  );
}

/* ---------- Texto digitando ---------- */
function Digitando({ frases }) {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    let f = 0, i = 0, apagando = false, timer;
    const tick = () => {
      const p = frases[f];
      setTxt(p.slice(0, i));
      if (!apagando && i < p.length) i++;
      else if (apagando && i > 0) i--;
      else if (!apagando) { apagando = true; timer = setTimeout(tick, 1500); return; }
      else { apagando = false; f = (f + 1) % frases.length; }
      timer = setTimeout(tick, apagando ? 35 : 70);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return <Text style={s.typed}>{txt}<Text style={{ color: C.green }}>▌</Text></Text>;
}

/* ---------- Foto com cards flutuantes ---------- */
function Flutuante({ style, titulo, sub, delay }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 2500, delay, useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 2500, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View style={[s.float, style, { transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) }] }]}>
      <Text style={s.floatT}>{titulo}</Text>
      <Text style={s.floatS}>{sub}</Text>
    </Animated.View>
  );
}

/* ---------- Barra de skill animada ---------- */
function Skill({ item, index }) {
  const w = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    w.setValue(0);
    Animated.timing(w, { toValue: item.nivel, duration: 900, delay: index * 60, useNativeDriver: false }).start();
  }, [item.nome]);
  return (
    <View style={s.skill}>
      <View style={s.skillIco}><Text style={s.skillIcoTxt}>{item.ico}</Text></View>
      <Text style={s.skillNome}>{item.nome}</Text>
      <View style={s.bar}>
        <Animated.View style={[s.barFill, { width: w.interpolate({ inputRange: [0, 100], outputRange: ["0%", "100%"] }) }]} />
      </View>
    </View>
  );
}

/* ---------- Formulário de contato (Flask /api/contato) ---------- */
function Contato() {
  const [form, setForm] = useState({ nome: "", contato: "", mensagem: "" });
  const [status, setStatus] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const set = (k) => (v) => setForm({ ...form, [k]: v });

  const enviar = async () => {
    setEnviando(true); setStatus(null);
    try {
      const r = await fetch(`${API_URL}/api/contato`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, tipo: "App mobile" }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.erro);
      setStatus({ ok: true, msg: j.mensagem });
      setForm({ nome: "", contato: "", mensagem: "" });
    } catch (e) {
      setStatus({ ok: false, msg: e.message || "Não foi possível enviar. Chame no Instagram @izaccode." });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <View style={s.card}>
      <TextInput style={s.input} placeholder="Nome" placeholderTextColor={C.muted} value={form.nome} onChangeText={set("nome")} />
      <TextInput style={s.input} placeholder="E-mail ou WhatsApp" placeholderTextColor={C.muted} value={form.contato} onChangeText={set("contato")} />
      <TextInput
        style={[s.input, { height: 110, textAlignVertical: "top" }]}
        placeholder="Conte sobre o seu projeto"
        placeholderTextColor={C.muted}
        multiline
        value={form.mensagem}
        onChangeText={set("mensagem")}
      />
      <Botao onPress={enviar}>{enviando ? "Enviando..." : "Enviar mensagem"}</Botao>
      {enviando && <ActivityIndicator color={C.green} style={{ marginTop: 10 }} />}
      {status && <Text style={{ color: status.ok ? C.green : "#FF7A7A", marginTop: 10 }}>{status.msg}</Text>}
    </View>
  );
}

/* ================= APP ================= */
export default function App() {
  return (
    <SafeAreaProvider>
      <Portfolio />
    </SafeAreaProvider>
  );
}

function Portfolio() {
  const scroll = useRef(null);
  const pos = useRef({});
  const [aba, setAba] = useState("Quem sou");
  const [filtro, setFiltro] = useState("Todas");
  const ir = (k) => scroll.current?.scrollTo({ y: (pos.current[k] || 0) - 10, animated: true });
  const marca = (k) => (e) => (pos.current[k] = e.nativeEvent.layout.y);
  const skills = SKILLS.filter((x) => filtro === "Todas" || x.cat === filtro);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="light" />
      {/* Barra superior */}
      <View style={s.nav}>
        <Image source={require("./assets/logo.png")} style={{ width: 34, height: 34 }} />
        <Text style={s.brand}>iz<Text style={{ color: C.green }}>code</Text></Text>
        <View style={{ flex: 1 }} />
        <Pressable onPress={() => ir("contato")} style={s.navBtn}><Text style={{ color: C.green, fontWeight: "700" }}>Contato</Text></Pressable>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView ref={scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
          {/* HERO */}
          <FadeIn style={s.photoWrap}>
            <View style={s.photoFrame}>
              <Image source={require("./assets/isaac.jpg")} style={s.photo} />
            </View>
            <Flutuante style={{ top: 20, left: -10 }} titulo="7º" sub="período" delay={0} />
            <Flutuante style={{ top: 190, right: -14 }} titulo="IA" sub="experiência" delay={800} />
            <Flutuante style={{ bottom: 16, left: -6 }} titulo="</>" sub="automação" delay={1600} />
          </FadeIn>

          <FadeIn delay={200}>
            <Text style={s.tag}>● Disponível para projetos</Text>
            <Text style={s.h1}>Olá, eu sou <Text style={{ color: C.green }}>{PERFIL.nome}</Text>.</Text>
            <Digitando frases={PERFIL.frases} />
            <Text style={s.lead}>{PERFIL.resumo}</Text>
            <View style={[s.row, { flexWrap: "wrap" }]}>
              <Botao onPress={() => ir("projetos")}>Ver projetos</Botao>
              <Botao ghost onPress={() => ir("contato")}>Fale comigo</Botao>
              <Botao ghost onPress={abrirWhatsApp}>WhatsApp</Botao>
            </View>
            <View style={[s.row, { marginTop: 14 }]}>
              {PERFIL.instagram.map((ig) => (
                <Pressable key={ig.user} onPress={() => abrir(ig.url)}>
                  <Text style={s.ig}>{ig.user}</Text>
                </Pressable>
              ))}
            </View>
          </FadeIn>

          {/* SOBRE */}
          <View onLayout={marca("sobre")}>
            <Titulo n="01">Sobre mim</Titulo>
            <View style={s.card}>
              <View style={[s.row, { flexWrap: "wrap", gap: 8, marginBottom: 14 }]}>
                {Object.keys(SOBRE).map((k) => (
                  <Chip key={k} ativo={aba === k} onPress={() => setAba(k)}>{k}</Chip>
                ))}
              </View>
              <Text style={s.p}>{SOBRE[aba]}</Text>
              <View style={s.stats}>
                {[["7º", "período"], ["10+", "tecnologias"], ["2", "sites no ar"]].map(([n, l]) => (
                  <View key={l} style={{ alignItems: "center", flex: 1 }}>
                    <Text style={s.statN}>{n}</Text>
                    <Text style={s.statL}>{l}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* SKILLS */}
          <View onLayout={marca("skills")}>
            <Titulo n="02">Stack & habilidades</Titulo>
            <View style={[s.row, { flexWrap: "wrap", gap: 8, marginBottom: 14 }]}>
              {["Todas", "Dev", "Web", "Dados"].map((f) => (
                <Chip key={f} ativo={filtro === f} onPress={() => setFiltro(f)}>{f}</Chip>
              ))}
            </View>
            <View style={s.grid}>
              {skills.map((item, i) => <Skill key={item.nome} item={item} index={i} />)}
            </View>
          </View>

          {/* PROJETOS */}
          <View onLayout={marca("projetos")}>
            <Titulo n="03">Projetos no ar</Titulo>
            {PROJETOS.map((p) => (
              <Pressable key={p.url} onPress={() => abrir(p.url)} style={({ pressed }) => [s.card, s.proj, pressed && { borderColor: C.green }]}>
                <View style={s.browser}>
                  <View style={s.dot} /><View style={s.dot} /><View style={s.dot} />
                  <Text style={s.url} numberOfLines={1}>{p.url.replace("https://", "")}</Text>
                </View>
                <Text style={s.pill}>{p.tag}</Text>
                <Text style={s.projNome}>{p.nome}</Text>
                <Text style={[s.p, { marginHorizontal: 18 }]}>{p.desc}</Text>
                <Text style={s.link}>Acessar site ↗</Text>
              </Pressable>
            ))}
          </View>

          {/* VÍDEOS */}
          <View onLayout={marca("videos")}>
            <Titulo n="04">Vídeos editados</Titulo>
            <View style={s.grid}>
              {(VIDEOS.length ? VIDEOS : [1, 2].map((n) => ({ titulo: `Vídeo ${n}`, descricao: "Em breve" }))).map((v, i) => (
                <Pressable key={i} disabled={!v.url} onPress={() => abrir(v.url)} style={s.video}>
                  <View style={s.play}><Text style={{ color: C.green, fontSize: 20 }}>▶</Text></View>
                  <Text style={s.skillNome}>{v.titulo}</Text>
                  <Text style={s.statL}>{v.descricao}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* CONTATO */}
          <View onLayout={marca("contato")}>
            <Titulo n="05">Vamos trabalhar juntos?</Titulo>
            <Text style={[s.lead, { marginBottom: 14 }]}>Precisa de um site, app, dashboard ou automação? Me mande uma mensagem.</Text>
            <Pressable
              onPress={abrirWhatsApp}
              style={({ pressed }) => [s.card, s.waCard, pressed && { transform: [{ scale: 0.98 }] }]}
              accessibilityRole="link"
              accessibilityLabel="Fale comigo no WhatsApp"
            >
              <Text style={[s.ig, { fontSize: 17, fontWeight: "700" }]}>Fale comigo no WhatsApp</Text>
              <Text style={s.statL}>Resposta rápida · (86) 98857-0543</Text>
            </Pressable>
            {PERFIL.instagram.map((ig) => (
              <Pressable key={ig.user} onPress={() => abrir(ig.url)} style={[s.card, { paddingVertical: 14 }]}>
                <Text style={[s.ig, { fontSize: 17 }]}>{ig.user}</Text>
                <Text style={s.statL}>Instagram {ig.label.toLowerCase()}</Text>
              </Pressable>
            ))}
            <Contato />
          </View>

          <View style={s.footer}>
            <Image source={require("./assets/logo.png")} style={{ width: 40, height: 40, marginBottom: 8 }} />
            <Text style={s.statL}>© {new Date().getFullYear()} Isaac · iz code</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  nav: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 1, borderColor: C.line },
  brand: { color: C.text, fontSize: 18, fontWeight: "700" },
  navBtn: { borderWidth: 1, borderColor: C.green, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 6 },
  content: { padding: 22, paddingBottom: 40 },
  row: { flexDirection: "row", gap: 12, alignItems: "center" },

  photoWrap: { alignSelf: "center", width: 260, marginTop: 10, marginBottom: 28 },
  photoFrame: { borderRadius: 26, overflow: "hidden", borderWidth: 2, borderColor: C.green, shadowColor: C.green, shadowOpacity: 0.35, shadowRadius: 20, elevation: 10 },
  photo: { width: 256, height: 341 },
  float: { position: "absolute", backgroundColor: "rgba(34,38,44,0.95)", borderWidth: 1, borderColor: C.line, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  floatT: { color: C.green, fontFamily: MONO, fontWeight: "700", fontSize: 18 },
  floatS: { color: C.muted, fontSize: 11 },

  tag: { alignSelf: "flex-start", color: C.green, backgroundColor: C.greenDim, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 5, fontFamily: MONO, fontSize: 12, overflow: "hidden", marginBottom: 12 },
  h1: { color: C.text, fontSize: 36, fontWeight: "800", lineHeight: 42 },
  typed: { color: C.green, fontFamily: MONO, fontSize: 16, marginVertical: 12, minHeight: 44 },
  lead: { color: C.muted, fontSize: 16, lineHeight: 24, marginBottom: 20 },
  ig: { color: C.green, fontFamily: MONO, fontSize: 14 },

  btn: { backgroundColor: C.green, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 99, alignItems: "center" },
  btnGhost: { backgroundColor: "transparent", borderWidth: 1, borderColor: C.green },
  btnTxt: { color: "#0F1A13", fontWeight: "800", fontSize: 15 },

  tituloRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 46, marginBottom: 18 },
  tituloNum: { color: C.green, fontFamily: MONO, fontSize: 15 },
  titulo: { color: C.text, fontSize: 24, fontWeight: "800", flexShrink: 1 },
  tituloLinha: { flex: 1, height: 1, backgroundColor: C.line },

  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 18, padding: 18, marginBottom: 14 },
  p: { color: "#C9D1D8", fontSize: 15, lineHeight: 23 },
  chip: { borderWidth: 1, borderColor: C.line, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 7 },
  chipAtivo: { borderColor: C.green, backgroundColor: C.greenDim },
  chipTxt: { color: C.muted, fontSize: 13 },
  stats: { flexDirection: "row", borderTopWidth: 1, borderColor: C.line, marginTop: 18, paddingTop: 16 },
  statN: { color: C.green, fontFamily: MONO, fontSize: 26, fontWeight: "700" },
  statL: { color: C.muted, fontSize: 12 },

  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  skill: { width: "48.5%", backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 16, padding: 14, marginBottom: 10 },
  skillIco: { width: 40, height: 40, borderRadius: 10, backgroundColor: C.greenDim, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  skillIcoTxt: { color: C.green, fontFamily: MONO, fontWeight: "700" },
  skillNome: { color: C.text, fontWeight: "700", fontSize: 14, marginBottom: 8 },
  bar: { height: 6, backgroundColor: C.line, borderRadius: 99, overflow: "hidden" },
  barFill: { height: "100%", backgroundColor: C.green, borderRadius: 99 },

  proj: { padding: 0, overflow: "hidden", paddingBottom: 18 },
  browser: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#1F2228", padding: 10, marginBottom: 14 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: C.line },
  url: { color: C.muted, fontFamily: MONO, fontSize: 11, marginLeft: 6, flex: 1 },
  pill: { alignSelf: "flex-start", marginHorizontal: 18, color: C.green, backgroundColor: C.greenDim, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3, fontSize: 12, overflow: "hidden" },
  projNome: { color: C.text, fontSize: 21, fontWeight: "800", marginHorizontal: 18, marginVertical: 8 },
  link: { color: C.green, fontWeight: "700", marginHorizontal: 18, marginTop: 12 },

  video: { width: "48.5%", aspectRatio: 9 / 14, backgroundColor: C.dark, borderWidth: 1, borderColor: C.line, borderRadius: 16, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  play: { width: 54, height: 54, borderRadius: 27, borderWidth: 2, borderColor: C.green, alignItems: "center", justifyContent: "center", marginBottom: 10 },

  waCard: { paddingVertical: 16, borderColor: C.green, backgroundColor: C.greenDim },
  input: { backgroundColor: C.dark, borderWidth: 1, borderColor: C.line, borderRadius: 12, color: C.text, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, marginBottom: 12 },
  footer: { alignItems: "center", marginTop: 40, paddingTop: 24, borderTopWidth: 1, borderColor: C.line },
});
