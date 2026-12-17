// Trilingual page for ARA 1189 (EN default, PT, ES).
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1189 — Loneliness Plan</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 85% -10%,#0f766e,transparent),radial-gradient(760px 520px at 0% 110%,#042f2e,transparent),#021a19;color:#ecfeff;min-height:100vh}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#ecfeff;font-weight:800;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#2dd4bf,#67e8f9);color:#111827}
h1{font-size:clamp(30px,5vw,54px);margin:16px 0 4px;line-height:1.05}
.sub{color:#99d8d2;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.metric{border-radius:22px;padding:18px;background:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14)}
.metric b{font-size:clamp(30px,4vw,44px);display:block;color:#2dd4bf;overflow-wrap:anywhere}
.metric span{color:#99d8d2}
.row{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:5px solid #2dd4bf}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#ecfeff;padding:14px;font-family:ui-monospace,monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:900;background:linear-gradient(90deg,#2dd4bf,#67e8f9);color:#111827;cursor:pointer;margin:12px 8px 0 0}
.btn.ghost{background:rgba(255,255,255,.10);color:#ecfeff;border:1px solid rgba(255,255,255,.25)}
.note{color:#99d8d2;font-size:14px;line-height:1.6;margin-top:16px}
.tank{position:relative;height:150px;margin-top:10px;overflow:hidden;border-radius:26px;background:linear-gradient(180deg,rgba(45,212,191,.28),rgba(4,47,46,.9));border:2px solid rgba(103,232,249,.45)}.bubble{position:absolute;bottom:-20px;width:16px;height:16px;border-radius:50%;border:2px solid rgba(236,254,255,.75);animation:rise 6s linear infinite}@keyframes rise{to{transform:translateY(-190px)}}.fish{position:absolute;width:64px;height:30px;border-radius:50%;background:linear-gradient(90deg,#2dd4bf,#67e8f9);animation:swim 9s ease-in-out infinite alternate}.fish:after{content:'';position:absolute;right:-18px;top:4px;border:11px solid transparent;border-left:18px solid #2dd4bf}.f1{left:16%;top:44px}.f2{left:58%;top:88px;transform:scale(.7);animation-delay:-3s}@keyframes swim{from{margin-left:0}to{margin-left:90px}}.weed{position:absolute;right:36px;bottom:0;width:14px;height:92px;border-radius:99px;background:repeating-linear-gradient(180deg,#14b8a6 0 16px,#0f766e 16px 32px)}.row{border-left-color:#2dd4bf}
@media(max-width:640px){.wrap{padding:14px}.card{padding:16px}}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1189</strong><span style="padding:8px 4px" data-i18n="local"></span></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="tank" aria-hidden="true"><span class="bubble" style="left:12%"></span><span class="bubble" style="left:30%;animation-delay:-2s"></span><span class="bubble" style="left:58%;animation-delay:-4s"></span><span class="bubble" style="left:80%;animation-delay:-1s"></span><span class="fish f1"></span><span class="fish f2"></span><span class="weed"></span></div>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><h2 data-i18n="overview"></h2><div class="metrics" id="metrics"></div>
<h3 data-i18n="details"></h3><div id="rows"></div></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input" aria-label="JSON"></textarea><br>
<button class="btn" id="run" data-i18n="run"></button><button class="btn ghost" id="demo" data-i18n="demo"></button>
<p id="msg" class="note" role="status"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={
 "en": {
  "local": "local · private",
  "title": "Loneliness Plan",
  "subtitle": "An aquarium-week against loneliness: seven small, graduated steps matched to your interests, comfort and minutes per day — each with a low-energy fallback.",
  "overview": "Your 7-day plan",
  "details": "Days, fallbacks and barrier tips",
  "try": "Build your plan",
  "tryhint": "Paste JSON like the example (minutes_per_day, comfort 1–5, interests, barriers, completed). Nothing leaves this machine.",
  "run": "Build plan",
  "demo": "Load demo",
  "ok": "Plan updated.",
  "err": "Invalid JSON or values.",
  "total": "planned minutes/week",
  "adherence": "adherence",
  "level": "comfort ramp",
  "day": "Day",
  "min": "min",
  "fallback": "low-energy fallback",
  "limits": "Honest limits: a gentle planning aid, not therapy or medical advice, and not a crisis service. If loneliness comes with thoughts of harming yourself, contact local emergency services, a crisis line in your country, or a trusted person right away. A health professional can help with persistent loneliness.",
  "act_send_song": "Send a song you love to someone",
  "act_book_note": "Share a short book note in a group/chat",
  "act_short_walk": "Short walk where people pass by",
  "act_voice_note": "Send a friendly voice note",
  "act_book_club_visit": "Visit a book club/library event",
  "act_walk_together": "Invite someone for a walk",
  "act_small_class": "Join a small class or workshop",
  "act_host_tea": "Host a tiny tea/coffee at home",
  "act_volunteer_shift": "Volunteer for a short shift",
  "act_photo_share": "Share a photo and ask a question",
  "act_market_hello": "Chat briefly at a local market/café",
  "act_group_game": "Join a casual group game",
  "tip_shyness": "Prepare one opening line; leaving early is allowed.",
  "tip_evenings": "Schedule contact before the heavy evening hours.",
  "tip_energy": "Use the low-energy fallback without guilt.",
  "tip_transport": "Prefer nearby or online options."
 },
 "pt": {
  "local": "local · privado",
  "title": "Plano de Solidão",
  "subtitle": "Uma semana-aquário contra a solidão: sete passos pequenos e graduais combinados aos seus interesses, conforto e minutos por dia — cada um com alternativa de baixa energia.",
  "overview": "Seu plano de 7 dias",
  "details": "Dias, alternativas e dicas para barreiras",
  "try": "Monte seu plano",
  "tryhint": "Cole JSON como o exemplo (minutes_per_day, comfort 1–5, interests, barriers, completed). Nada sai desta máquina.",
  "run": "Montar plano",
  "demo": "Carregar demo",
  "ok": "Plano atualizado.",
  "err": "JSON ou valores inválidos.",
  "total": "minutos planejados/semana",
  "adherence": "adesão",
  "level": "rampa de conforto",
  "day": "Dia",
  "min": "min",
  "fallback": "alternativa de baixa energia",
  "limits": "Limites honestos: ajuda gentil de planejamento, não é terapia nem orientação médica, e não é serviço de crise. Se a solidão vier com pensamentos de se machucar, procure imediatamente emergência local, uma linha de crise do seu país ou uma pessoa de confiança. Um profissional de saúde pode ajudar na solidão persistente.",
  "act_send_song": "Enviar uma música que você ama a alguém",
  "act_book_note": "Compartilhar uma nota curta de livro num grupo/chat",
  "act_short_walk": "Caminhada curta onde pessoas passam",
  "act_voice_note": "Enviar um áudio amigável",
  "act_book_club_visit": "Visitar um clube de leitura/evento de biblioteca",
  "act_walk_together": "Convidar alguém para caminhar",
  "act_small_class": "Entrar numa aula pequena ou oficina",
  "act_host_tea": "Receber um chá/café pequeno em casa",
  "act_volunteer_shift": "Voluntariar-se por um turno curto",
  "act_photo_share": "Compartilhar uma foto e fazer uma pergunta",
  "act_market_hello": "Conversar brevemente num mercado/café local",
  "act_group_game": "Entrar num jogo casual em grupo",
  "tip_shyness": "Prepare uma frase de abertura; sair cedo é permitido.",
  "tip_evenings": "Agende contato antes das horas pesadas da noite.",
  "tip_energy": "Use a alternativa de baixa energia sem culpa.",
  "tip_transport": "Prefira opções perto ou online."
 },
 "es": {
  "local": "local · privado",
  "title": "Plan contra la Soledad",
  "subtitle": "Una semana-acuario contra la soledad: siete pasos pequeños y graduales según tus intereses, comodidad y minutos por día, cada uno con alternativa de baja energía.",
  "overview": "Tu plan de 7 días",
  "details": "Días, alternativas y consejos para barreras",
  "try": "Crea tu plan",
  "tryhint": "Pega JSON como el ejemplo (minutes_per_day, comfort 1–5, interests, barriers, completed). Nada sale de esta máquina.",
  "run": "Crear plan",
  "demo": "Cargar demo",
  "ok": "Plan actualizado.",
  "err": "JSON o valores no válidos.",
  "total": "minutos planificados/semana",
  "adherence": "adherencia",
  "level": "rampa de comodidad",
  "day": "Día",
  "min": "min",
  "fallback": "alternativa de baja energía",
  "limits": "Límites honestos: ayuda amable de planificación, no es terapia ni consejo médico, y no es un servicio de crisis. Si la soledad viene con pensamientos de hacerte daño, contacta de inmediato con emergencias locales, una línea de crisis de tu país o una persona de confianza. Un profesional de salud puede ayudar con la soledad persistente.",
  "act_send_song": "Enviar una canción que te encanta a alguien",
  "act_book_note": "Compartir una nota breve de un libro en un grupo/chat",
  "act_short_walk": "Paseo corto por donde pasa gente",
  "act_voice_note": "Enviar una nota de voz amable",
  "act_book_club_visit": "Visitar un club de lectura/evento de biblioteca",
  "act_walk_together": "Invitar a alguien a caminar",
  "act_small_class": "Unirse a una clase pequeña o taller",
  "act_host_tea": "Ofrecer un té/café pequeño en casa",
  "act_volunteer_shift": "Ser voluntario/a en un turno corto",
  "act_photo_share": "Compartir una foto y hacer una pregunta",
  "act_market_hello": "Charlar brevemente en un mercado/café local",
  "act_group_game": "Unirse a un juego casual en grupo",
  "tip_shyness": "Prepara una frase inicial; irte temprano está permitido.",
  "tip_evenings": "Programa el contacto antes de las horas pesadas de la noche.",
  "tip_energy": "Usa la alternativa de baja energía sin culpa.",
  "tip_transport": "Prefiere opciones cercanas o en línea."
 }
};
let lang=localStorage.getItem("ara1189-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function extra(d,t){const rows=d.days.map(x=>[t.day+" "+x.day+" · "+t["act_"+x.activity],x.minutes+" "+t.min+" · "+t.fallback+": "+t["act_"+x.fallback]]);
 d.barrier_tips.forEach(k=>rows.push(["→",t["tip_"+k]]));
 return{metrics:[[t.total,String(d.total_minutes)],[t.adherence,d.adherence===null?"—":Math.round(d.adherence*100)+"%"],[t.level,d.start_level+" → "+d.end_level]],rows:rows}}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||e.dataset.i18n);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const t=I18N[lang];const x=extra(data,t);
 document.getElementById("metrics").innerHTML=x.metrics.map(m=>'<div class="metric"><b>'+esc(m[1])+'</b><span>'+esc(m[0])+'</span></div>').join("");
 document.getElementById("rows").innerHTML=x.rows.map(r=>'<div class="row"><span>'+esc(r[0])+'</span><strong>'+esc(r[1])+'</strong></div>').join("");}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1189-lang",lang);apply();});
async function loadDemo(){const r=await fetch("/api/demo");data=await r.json();render();}
document.getElementById("demo").onclick=async()=>{await loadDemo();document.getElementById("msg").textContent=I18N[lang].ok;};
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0;data=await r.json();render();document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
document.getElementById("input").value="{\"minutes_per_day\": 30, \"comfort\": 2, \"interests\": [\"music\", \"books\", \"walking\"], \"barriers\": [\"shyness\", \"evenings\"], \"completed\": [true, true, false, true, false, false, true]}";
loadDemo().then(apply);apply();
</script></body></html>
`;
