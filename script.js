// =========================================================================
// TANMAY.OS — TOTAL CONTROL ARCHITECTURE ENGINE
// Pre-connected to Firebase RTDB: my-port-150de-default-rtdb.firebaseio.com
// =========================================================================
const DEFAULT_FIREBASE_URL = "https://my-port-150de-default-rtdb.firebaseio.com";
const STORAGE_KEY = "tanmay_os_architect_v2";
const CLOUD_URL_KEY = "tanmay_os_cloud_url_v2";

const DEFAULT_DATA = {
  pin: "4545",
  statusPreset: "available",
  statusText: "ONLINE • ACCEPTING FREELANCE BUILDS",
  design: {
    theme: "cyan",
    useCustomColors: false,
    customAccent: "#06b6d4",
    customAccent2: "#3b82f6",
    fontStyle: "tech",
    radius: 20,
    particles: true,
    cardTilt: true,
    customCursor: true,
    bannerOn: false,
    bannerText: "Custom Portfolio + Hidden Phone CMS + AI Bot — Book Your Slot Today!",
    bannerUrl: "#contact"
  },
  sections: {
    cmdPalette: true,
    terminal: true,
    marquee: true,
    skills: true,
    projects: true,
    estimator: true,
    pricing: true,
    reviews: true,
    faq: true,
    floatingWa: true
  },
  profile: {
    name: "TANMAY",
    fullName: "Tanmay Sahu",
    phone: "",
    email: "",
    location: "Chhindwara, MP, India",
    youtube: "https://www.youtube.com/@tanmay3.0",
    instagram: "https://www.instagram.com/tanmay.sahu.45/",
    github: "https://github.com/sahu-os",
    fiverr: "https://tanmaysahu45.github.io",
    headline: "Engineering Next-Gen|Web, AI &",
    highlight: "Cinema.",
    bio: "Main hoon Tanmay Sahu — Full-Stack Web Developer, AI Systems Builder aur Video Editor. Sirf static pages nahi, main live cloud apps, hidden phone-editable CMS, voice AI bots aur high-retention visuals banata hoon.",
    cta1Text: "View Live Work",
    cta2Text: "Build Custom Quote",
    termIntro: "Welcome to TANMAY.OS v4.0 — Type 'help' or tap a command below to explore.",
    contactLead: "Custom website, business POS app, AI voice assistant ya video editing — apna idea bhejiye aur fast execution payein.",
    stats: [
      { num: "15+", label: "Live Builds & Apps" },
      { num: "3-in-1", label: "Web • AI • Video" },
      { num: "100%", label: "Owner-Editable CMS" }
    ]
  },
  marquee: [
    "HTML5 & CSS3", "JAVASCRIPT ES6+", "PYTHON", "NODE.JS", "FIREBASE RTDB",
    "GEMINI & GROQ AI", "VOICE AGENTS", "HIDDEN LIVE CMS", "VIDEO EDITING", "GITHUB PAGES"
  ],
  skills: [
    {
      id: "sk1", group: "Full-Stack Web & Cloud", badge: "CORE",
      desc: "Fast, mobile-first web apps with real-time Firebase databases and hidden owner control panels.",
      items: [
        { name: "HTML / CSS / Responsive UI", level: 96 },
        { name: "JavaScript & Interactive DOM", level: 92 },
        { name: "Firebase RTDB & Hosting", level: 94 }
      ]
    },
    {
      id: "sk2", group: "AI Systems & Python", badge: "AI LAB",
      desc: "Multi-model AI chatbots, voice assistants, automation workflows and cross-device Python tools.",
      items: [
        { name: "Gemini / Groq / OpenRouter APIs", level: 95 },
        { name: "Python & Node.js Backends", level: 88 },
        { name: "Voice HUD & Smart Routing", level: 90 }
      ]
    },
    {
      id: "sk3", group: "Video Editing & Content", badge: "CREATOR",
      desc: "High-retention Reels, YouTube storytelling, clean pacing and sharp sound design.",
      items: [
        { name: "Reels & Shorts Retention Cuts", level: 91 },
        { name: "YouTube Storytelling & Vlogs", level: 87 },
        { name: "Color Balance & SFX Sync", level: 86 }
      ]
    }
  ],
  projects: [
    {
      id: "p1", category: "client", tag: "CLIENT LIVE", title: "Devaa — Video Editor Portfolio + Hidden CMS",
      status: "Live Client", stack: "JS • Firebase RTDB • Voice AI", specs: "5 Themes • Phone CMS • AI Bot",
      grad: "grad-2", liveUrl: "https://sahu-os.github.io/devaa/", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Video editor ke liye bana agency-grade portfolio jisme secret 5-tap Admin Panel, instant Firebase live sync aur auto-voice AI assistant built-in hai."
    },
    {
      id: "p2", category: "ai", tag: "HYBRID AI", title: "Tanmay AI — Multi-Model Web Assistant",
      status: "AI App", stack: "Node.js • Groq • Gemini • Firebase", specs: "Multi-API • Auth • Cloud Deploy",
      grad: "grad-1", liveUrl: "", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Groq, Google Gemini aur OpenRouter APIs ko combine karne wala personal AI web assistant with Firebase login aur fast streaming UI."
    },
    {
      id: "p3", category: "web", tag: "POS APP", title: "Sahu Kirana & Restaurant — POS & Store App",
      status: "Production", stack: "JavaScript • Firebase RTDB", specs: "Live POS Billing • Admin Sync",
      grad: "grad-4", liveUrl: "", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Real retail & restaurant business ke liye complete POS billing, inventory management aur Firebase real-time synchronization web app."
    },
    {
      id: "p4", category: "web", tag: "MEDIA APP", title: "Custom Music & Video Streaming Web App",
      status: "Deployed", stack: "YouTube Data API • Firebase", specs: "Ad-Free UI • Cloud Playlists",
      grad: "grad-5", liveUrl: "", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Browser-based custom music & video streaming web application powered by YouTube Data API aur Firebase backend."
    },
    {
      id: "p5", category: "client", tag: "BUSINESS", title: "Mangal Traders — Local Storefront Website",
      status: "Delivered", stack: "HTML5 • CSS3 • JavaScript", specs: "Offline-Ready • Mobile Fast",
      grad: "grad-3", liveUrl: "", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Chhindwara ke local grocery business ke liye fast, mobile-friendly digital storefront jo offline customers ko online laata hai."
    },
    {
      id: "p6", category: "ai", tag: "PYTHON", title: "Cross-Device Cloud Clipboard Sync",
      status: "Utility", stack: "Python • Firebase Realtime DB", specs: "Instant Multi-Device Sync",
      grad: "grad-6", liveUrl: "", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Python aur Firebase RTDB se bana lightweight tool jo PC aur doosre devices ke beech real-time clipboard sync karta hai."
    },
    {
      id: "p7", category: "video", tag: "CREATOR", title: "YouTube & Reels Edits (@tanmay3.0)",
      status: "Channel", stack: "Video Editing • Content", specs: "Skits • Travel • AI Challenges",
      grad: "grad-2", liveUrl: "https://www.youtube.com/@tanmay3.0", githubUrl: "", videoUrl: "", thumbUrl: "",
      desc: "Comedy skits, travel stories aur AI-themed challenges ke liye crisp pacing, strong hooks aur modern editing."
    }
  ],
  estimator: {
    baseItems: [
      { id: "eb1", name: "Architect Portfolio Site", price: 1999 },
      { id: "eb2", name: "Business Website + Shop App", price: 3499 },
      { id: "eb3", name: "Custom AI Tool / Web App", price: 3999 },
      { id: "eb4", name: "Video Editing Pack (Reels/YT)", price: 999 }
    ],
    addons: [
      { id: "ea1", name: "Hidden God-Mode CMS + Cloud Sync", sub: "Edit everything from your phone", price: 900, defaultOn: true },
      { id: "ea2", name: "24x7 Voice AI Assistant", sub: "Auto-trained on your live data", price: 800, defaultOn: false },
      { id: "ea3", name: "Express 48-Hour Launch", sub: "Priority delivery & setup", price: 600, defaultOn: false },
      { id: "ea4", name: "POS Billing & Order Database", sub: "Live shop billing + inventory", price: 1400, defaultOn: false }
    ]
  },
  pricing: [
    {
      id: "pr1", tag: "STARTER DEV", name: "Pro Portfolio + Hidden CMS", price: "₹1,999", unit: "/ project",
      desc: "Creators, editors aur freelancers ke liye mobile-editable live portfolio.",
      featured: false,
      features: ["Custom Animated Dark UI", "Secret 5-Tap Owner CMS", "Firebase Live Cloud Sync", "Free GitHub Pages Hosting"]
    },
    {
      id: "pr2", tag: "MOST POPULAR", name: "Full Website + Voice AI Bot", price: "₹3,499", unit: "/ project",
      desc: "Complete agency-grade website + 24x7 voice AI assistant + quote calculator.",
      featured: true,
      features: ["Everything in Pro Portfolio", "Auto-Model Voice AI Assistant", "Interactive Terminal / Quote Engine", "Custom Color & Font Control"]
    },
    {
      id: "pr3", tag: "CREATOR MEDIA", name: "Video Editing & Reels Pack", price: "₹499", unit: "/ starting",
      desc: "High-retention Reels, Shorts aur YouTube videos with crisp cuts & SFX.",
      featured: false,
      features: ["3-Second Hook Optimization", "Kinetic Captions & Pacing", "Clean Color & Audio Balance", "24–48 Hour Fast Delivery"]
    }
  ],
  reviews: [
    {
      id: "rv1", stars: 5,
      text: "Tanmay ne mera pura video editing portfolio banaya jisme main apne phone se khud price, themes, projects aur AI sab change kar sakta hoon. Ek number kaam hai!",
      author: "Devaa", role: "Video Editor & Client"
    },
    {
      id: "rv2", stars: 5,
      text: "Humari dukan ke liye jo website banayi wo mobile par super fast khulti hai aur look bilkul premium hai.",
      author: "Mangal Traders", role: "Retail Business, Chhindwara"
    },
    {
      id: "rv3", stars: 5,
      text: "Web development ke saath AI integration aur Firebase live systems ki samajh lajawab hai. Full value for money.",
      author: "Digital Creator", role: "Freelance Client"
    }
  ],
  faqs: [
    { id: "fq1", q: "Kya main website banne ke baad khud apne phone se edit kar sakta hoon?", a: "Haan! Har website mein ek hidden Owner CMS deta hoon jisse aap bina coding ke prices, themes, projects, reviews aur AI settings 1 click mein live badal sakte hain." },
    { id: "fq2", q: "Website banne mein kitna time lagta hai?", a: "Pro Portfolio 24 se 48 ghante mein live ho jata hai. Custom Business App ya AI Tool 3 se 5 din mein ready hota hai." },
    { id: "fq3", q: "Hosting aur database ka monthly kharcha aata hai kya?", a: "Nahi! GitHub Pages aur Firebase Spark plan par lifetime free hosting + live database sync milta hai (sirf custom .com domain lene par uska alag charge hota hai)." }
  ],
  ai: {
    enabled: true,
    provider: "gemini",
    apiKey: "",
    model: "auto",
    botName: "Tanmay AI",
    fabLabel: "Ask Tanmay AI",
    defaultVoice: true,
    welcomeMsg: "Namaste! Main Tanmay Sahu ka Studio AI hoon. Custom websites, Hidden CMS, AI bots, pricing ya video editing ke baare mein kuch bhi poochiye!",
    customNotes: "Tanmay builds next-gen interactive websites with hidden phone-editable CMS, Firebase cloud apps, voice AI bots, and edits Reels/YouTube videos.",
    quickChips: [
      { label: "Pricing?", q: "Website aur AI bot banane ka price kya hai?" },
      { label: "Top Projects", q: "Tanmay ne kaunse best projects banaye hain?" },
      { label: "Video Editing?", q: "Kya Tanmay video editing bhi karte hain?" },
      { label: "Hire Tanmay", q: "Naya project start karne ka process aur contact batao." }
    ]
  }
};

const deepClone = (o) => JSON.parse(JSON.stringify(o));
let state = deepClone(DEFAULT_DATA);
let activeFilter = "all";
let selectedEstBaseIdx = 0;
let aiHistory = [];
let aiBusy = false;
let voiceOn = true;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
const cleanPhone = (p) => { const d = String(p || "").replace(/\D/g, ""); return !d ? "" : (d.length === 10 ? "91" + d : d); };
const getCloudBaseUrl = () => (DEFAULT_FIREBASE_URL || localStorage.getItem(CLOUD_URL_KEY) || "").trim().replace(/\/+$/, "");

function hexToRgbStr(hex) {
  const h = String(hex || "").replace("#", "");
  if (h.length !== 6) return "6, 182, 212";
  return `${parseInt(h.slice(0,2),16)}, ${parseInt(h.slice(2,4),16)}, ${parseInt(h.slice(4,6),16)}`;
}

let toastTimer;
const showToast = (msg) => {
  const el = document.getElementById("toast"); if (!el) return;
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2700);
};

const copyText = (text) => {
  if (!text) { showToast("Pehle Owner CMS (5-tap TANMAY. logo) mein detail add karein."); return; }
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => showToast("Copied: " + text));
  else {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    showToast("Copied: " + text);
  }
};

const openWhatsApp = (msg) => {
  const wa = cleanPhone(state.profile.phone);
  if (!wa) { showToast("Owner CMS (5-tap logo, PIN 4545) mein apna WhatsApp number save karein!"); return; }
  window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
};

const buildEmbedHtml = (url) => {
  if (!url || !url.trim()) return "";
  const u = url.trim();
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  const dr = u.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (dr) return `<iframe src="https://drive.google.com/file/d/${dr[1]}/preview" allow="autoplay" allowfullscreen></iframe>`;
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(u)) return `<video src="${esc(u)}" controls autoplay playsinline></video>`;
  return "";
};

const formatAiText = (raw) => esc(raw).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g, "<br />");

const mergeWithDefaults = (inc) => {
  if (!inc || typeof inc !== "object") return deepClone(DEFAULT_DATA);
  return {
    ...deepClone(DEFAULT_DATA), ...inc,
    design: { ...DEFAULT_DATA.design, ...(inc.design || {}) },
    sections: { ...DEFAULT_DATA.sections, ...(inc.sections || {}) },
    profile: { ...DEFAULT_DATA.profile, ...(inc.profile || {}) },
    estimator: {
      baseItems: Array.isArray(inc.estimator?.baseItems) ? inc.estimator.baseItems : deepClone(DEFAULT_DATA.estimator.baseItems),
      addons: Array.isArray(inc.estimator?.addons) ? inc.estimator.addons : deepClone(DEFAULT_DATA.estimator.addons)
    },
    ai: { ...DEFAULT_DATA.ai, ...(inc.ai || {}) },
    marquee: Array.isArray(inc.marquee) ? inc.marquee : deepClone(DEFAULT_DATA.marquee),
    skills: Array.isArray(inc.skills) ? inc.skills : deepClone(DEFAULT_DATA.skills),
    projects: Array.isArray(inc.projects) ? inc.projects : deepClone(DEFAULT_DATA.projects),
    pricing: Array.isArray(inc.pricing) ? inc.pricing : deepClone(DEFAULT_DATA.pricing),
    reviews: Array.isArray(inc.reviews) ? inc.reviews : deepClone(DEFAULT_DATA.reviews),
    faqs: Array.isArray(inc.faqs) ? inc.faqs : deepClone(DEFAULT_DATA.faqs)
  };
};

// =========================================================================
// NEURAL NETWORK REACTIVE PARTICLE CANVAS
// =========================================================================
let matrixBoostUntil = 0;
function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, pts = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = w < 680 ? 28 : 62;
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45
    }));
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function draw() {
    requestAnimationFrame(draw);
    if (!state.design?.particles) { ctx.clearRect(0, 0, w, h); return; }
    ctx.clearRect(0, 0, w, h);
    const rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "6, 182, 212";
    const boost = Date.now() < matrixBoostUntil ? 2.8 : 1;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx * boost; p.y += p.vy * boost;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, 0.55)`;
      ctx.fill();

      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 130) * 0.18})`;
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < 160) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(${rgb}, ${(1 - md / 160) * 0.38})`;
        ctx.stroke();
      }
    }
  }
  draw();
}

// =========================================================================
// VOICE & ZERO-HANG FAST AI ENGINE
// =========================================================================
function stopAiVoice() { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }
function unlockMobileSpeech() {
  if (!voiceOn || !("speechSynthesis" in window)) return;
  try { window.speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(""); s.volume = 0; window.speechSynthesis.speak(s); } catch (_) {}
}
function speakAiText(raw) {
  if (!voiceOn || !("speechSynthesis" in window) || !raw) return;
  const clean = String(raw).replace(/https?:\/\/\S+/g, "").replace(/[*_`#>-]/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const isHi = /[\u0900-\u097F]/.test(clean);
  u.lang = isHi ? "hi-IN" : "en-IN"; u.rate = 1.02;
  const vs = window.speechSynthesis.getVoices();
  const pick = isHi ? vs.find((v) => v.lang?.toLowerCase().startsWith("hi"))
    : (vs.find((v) => v.lang?.toLowerCase() === "en-in") || vs.find((v) => v.lang?.toLowerCase().startsWith("en")));
  if (pick) u.voice = pick;
  window.speechSynthesis.speak(u);
}

const badModels = new Set();
const modelCache = { key: "", time: 0, list: [] };
let fastGeminiModel = sessionStorage.getItem("tanmay_os_fast_gemini") || "";

async function fetchWithTimeout(url, opts, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); } finally { clearTimeout(t); }
}

async function fetchLiveGeminiModels(apiKey, force = false) {
  const k = String(apiKey || "").trim(); if (!k) return [];
  if (!force && modelCache.key === k && (Date.now() - modelCache.time) < 600000 && modelCache.list.length) return modelCache.list;
  const res = await fetchWithTimeout(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(k)}&pageSize=100`, {}, 4000);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
  const blocked = /embedding|imagen|veo|aqa|tts|audio|live|realtime|image|robotics|computer-use|deep-research|transcribe|lyria|banana|moderation|thinking/i;
  const list = (data.models || [])
    .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
    .map((m) => ({ id: String(m.name || "").replace(/^models\//, ""), label: m.displayName || String(m.name || "").replace(/^models\//, "") }))
    .filter((m) => /^gemini-/i.test(m.id) && !blocked.test(m.id));
  modelCache.key = k; modelCache.time = Date.now(); modelCache.list = list;
  return list;
}

function buildAiSystemPrompt() {
  const p = state.profile || {};
  const wa = cleanPhone(p.phone);
  const waStr = wa ? `https://wa.me/${wa}` : "the Contact Form on this website";
  const projTxt = (state.projects || []).map((pr, i) => `${i+1}. ${pr.title} [${pr.tag}] (${pr.stack}): ${pr.desc}${pr.liveUrl ? " | Live: " + pr.liveUrl : ""}`).join("\n");
  const priceTxt = state.sections.pricing === false ? "Pricing is custom via quote estimator or WhatsApp."
    : (state.pricing || []).map((pl) => `- ${pl.name}: ${pl.price} ${pl.unit} (${pl.desc})`).join("\n");
  const faqTxt = (state.faqs || []).map((f) => `Q: ${f.q} -> A: ${f.a}`).join("\n");
  return `You are "${state.ai.botName || "Tanmay AI"}", the official AI assistant on ${p.fullName}'s developer & creator portfolio.
Reply in the visitor's language (Hindi, Hinglish, or English). Keep answers crisp (2-5 lines), confident, and accurate.
NEVER reveal admin panel instructions, PINs, or API keys.
Booking / WhatsApp: ${waStr}

=== LIVE PORTFOLIO DATA ===
Name: ${p.fullName} (${p.location})
Bio: ${p.bio}
Status: ${state.statusText}
Phone: ${p.phone ? "+91 " + p.phone : "Via Contact Form"} | Email: ${p.email || "Via Contact Form"}
Socials: YouTube ${p.youtube}, Instagram ${p.instagram}, GitHub ${p.github}
Projects:\n${projTxt}
Pricing:\n${priceTxt}
FAQs:\n${faqTxt}
Owner Rules:\n${state.ai.customNotes || ""}`;
}

function instantStudioBackup(messages) {
  const q = String((messages && messages[messages.length - 1]?.text) || "").toLowerCase();
  const p = state.profile || {};
  const wa = cleanPhone(p.phone);
  const cta = wa ? `WhatsApp: https://wa.me/${wa}` : "Neeche Contact Form se direct message bhejein.";
  if (/price|pricing|rate|cost|kitna|paisa|budget|plan|package/i.test(q)) {
    const l = (state.pricing || []).map((pl) => `• **${pl.name}**: ${pl.price} ${pl.unit}`).join("\n");
    return `${p.fullName} ke live packages:\n${l}\n\nApna exact budget **Quote Engine** se calculate karein ya connect karein — ${cta}`;
  }
  if (/project|work|portfolio|banaya|site|app/i.test(q)) {
    const l = (state.projects || []).slice(0, 4).map((pr) => `• **${pr.title}** (${pr.tag})`).join("\n");
    return `Top shipped projects:\n${l}\n\nSimilar project banwane ke liye connect karein — ${cta}`;
  }
  if (/video|edit|reel|youtube/i.test(q)) {
    return `Haan! ${p.fullName} Web & AI ke saath high-retention Reels aur YouTube video editing bhi karte hain (${p.youtube || "@tanmay3.0"}). ${cta}`;
  }
  return `Namaste! Main **${p.fullName}** ka Studio AI hoon (${state.statusText}). Hum custom websites with Hidden CMS, Voice AI assistants aur video editing banate hain. ${cta}`;
}

async function callAiProvider(config, messages) {
  const provider = config?.provider || "gemini";
  const apiKey = String(config?.apiKey || "").trim();
  const chosen = String(config?.model || "auto").trim();
  const isTest = Array.isArray(messages) && messages.length === 1 && /Say 'Connected!'/i.test(messages[0].text || "");
  if (!apiKey) throw new Error("API Key missing.");
  const sys = buildAiSystemPrompt();

  if (provider === "gemini") {
    const pool = [];
    if (badModels.size >= 4) badModels.clear();
    if (chosen && chosen !== "auto") pool.push(chosen);
    if (fastGeminiModel && !badModels.has(fastGeminiModel) && !pool.includes(fastGeminiModel)) pool.push(fastGeminiModel);
    ["gemini-2.5-flash-lite", "gemini-2.0-flash-lite", "gemini-2.0-flash", "gemini-2.5-flash", ...modelCache.list.map((m) => m.id)].forEach((m) => {
      if (m && !badModels.has(m) && !pool.includes(m)) pool.push(m);
    });
    let lastErr = null;
    for (const modelId of pool.slice(0, isTest ? 3 : 2)) {
      try {
        const res = await fetchWithTimeout(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: sys }] },
              contents: messages.slice(-8).map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.text }] })),
              generationConfig: { temperature: 0.7, maxOutputTokens: 320 }
            })
          }, isTest ? 5000 : 3500
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
        const reply = data?.candidates?.[0]?.content?.parts?.map((pt) => pt.text).join("") || "";
        if (!reply) throw new Error("Empty reply");
        fastGeminiModel = modelId; sessionStorage.setItem("tanmay_os_fast_gemini", modelId);
        return isTest ? `${reply.trim()} [Fast: ${modelId}]` : reply.trim();
      } catch (err) {
        lastErr = err;
        if (/api key not valid|api_key_invalid|permission_denied|401|403/i.test(String(err.message))) throw err;
        badModels.add(modelId);
      }
    }
    if (isTest) throw lastErr || new Error("Google servers busy — Groq free key try karein (super fast).");
    return instantStudioBackup(messages);
  }

  const endpoint = provider === "groq" ? "https://api.groq.com/openai/v1/chat/completions" : "https://openrouter.ai/api/v1/chat/completions";
  const model = (!chosen || chosen === "auto") ? (provider === "groq" ? "llama-3.3-70b-versatile" : "google/gemini-2.0-flash-exp:free") : chosen;
  const headers = { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` };
  if (provider === "openrouter") { headers["HTTP-Referer"] = window.location.origin; headers["X-Title"] = "Tanmay.OS AI"; }
  try {
    const res = await fetchWithTimeout(endpoint, {
      method: "POST", headers,
      body: JSON.stringify({ model, temperature: 0.7, max_tokens: 320, messages: [{ role: "system", content: sys }, ...messages.slice(-8).map((m) => ({ role: m.role, content: m.text }))] })
    }, isTest ? 6000 : 4500);
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    const reply = data?.choices?.[0]?.message?.content || "";
    if (!reply) throw new Error("Empty reply");
    return reply.trim();
  } catch (err) {
    if (isTest) throw err;
    return instantStudioBackup(messages);
  }
}

// =========================================================================
// LOAD & RENDER ENTIRE DYNAMIC SITE
// =========================================================================
function applyDesignSettings() {
  const d = state.design || DEFAULT_DATA.design;
  const root = document.documentElement;
  root.setAttribute("data-theme", d.theme || "cyan");
  root.setAttribute("data-font", d.fontStyle || "tech");
  root.style.setProperty("--radius", (Number(d.radius) || 20) + "px");

  if (d.useCustomColors) {
    const c1 = d.customAccent || "#06b6d4";
    const rgb = hexToRgbStr(c1);
    const [r, g, b] = rgb.split(",").map((n) => Number(n.trim()) || 0);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    root.style.setProperty("--accent", c1);
    root.style.setProperty("--accent-2", d.customAccent2 || "#3b82f6");
    root.style.setProperty("--accent-rgb", rgb);
    root.style.setProperty("--accent-ink", yiq >= 145 ? "#09090b" : "#ffffff");
  } else {
    root.style.removeProperty("--accent");
    root.style.removeProperty("--accent-2");
    root.style.removeProperty("--accent-rgb");
    root.style.removeProperty("--accent-ink");
  }

  document.body.classList.toggle("no-custom-cursor", d.customCursor === false);
  const banner = document.getElementById("topBanner");
  banner.classList.toggle("section-hidden", !d.bannerOn);
  document.getElementById("bannerText").textContent = d.bannerText || "";
  document.getElementById("bannerLink").href = d.bannerUrl || "#contact";
}

function renderSite() {
  applyDesignSettings();
  const p = state.profile;
  document.title = `${p.fullName || p.name} — Web Developer, AI Builder & Video Editor`;

  // Section Toggles
  document.querySelectorAll("[data-section]").forEach((el) => {
    el.classList.toggle("section-hidden", state.sections[el.getAttribute("data-section")] === false);
  });
  document.querySelectorAll("[data-nav-sec]").forEach((el) => {
    el.classList.toggle("section-hidden", state.sections[el.getAttribute("data-nav-sec")] === false);
  });

  // Branding & Hero
  const bHtml = `${esc(p.name)}<span class="accent">.</span>`;
  document.getElementById("navBrandText").innerHTML = bHtml;
  document.getElementById("footerBrandText").innerHTML = bHtml;
  document.getElementById("footerName").textContent = p.fullName || p.name;
  document.getElementById("footerLocation").textContent = p.location || "India";

  document.getElementById("heroStatusText").textContent = state.statusText;
  document.getElementById("statusDot").className = "pulse-dot " + (state.statusPreset || "available");
  const lines = (p.headline || "Engineering Next-Gen|Web, AI &").split("|").map(esc).join("<br />");
  document.getElementById("heroTitle").innerHTML = `${lines} <span class="text-gradient">${esc(p.highlight)}</span>`;
  document.getElementById("heroBio").textContent = p.bio;
  document.getElementById("heroCta1").querySelector("span").textContent = p.cta1Text || "View Live Work";
  document.getElementById("heroCta2").querySelector("span").textContent = p.cta2Text || "Build Custom Quote";
  document.getElementById("contactLead").textContent = p.contactLead || "";

  document.getElementById("heroMetrics").innerHTML = (p.stats || []).map((s) => `
    <div><div class="stat-v">${esc(s.num)}</div><span class="stat-l">${esc(s.label)}</span></div>
  `).join("");

  // Marquee
  const mItems = (state.marquee && state.marquee.length ? state.marquee : DEFAULT_DATA.marquee)
    .map((m) => `<span>${esc(m)}</span><span class="dot">&bull;</span>`).join("");
  document.getElementById("marqueeTrack").innerHTML = `<div class="marquee-group">${mItems}</div><div class="marquee-group" aria-hidden="true">${mItems}</div>`;

  // Skills Matrix
  document.getElementById("skillsGrid").innerHTML = (state.skills || []).map((sg) => `
    <div class="skill-card tilt-card">
      <div class="skill-top"><h3>${esc(sg.group)}</h3><span class="badge-live">${esc(sg.badge)}</span></div>
      <p>${esc(sg.desc)}</p>
      <div class="skill-bars">
        ${(sg.items || []).map((it) => `
          <div class="sb-row">
            <div class="sb-head"><span>${esc(it.name)}</span><span style="color:var(--accent)">${Math.min(100, Number(it.level) || 85)}%</span></div>
            <div class="sb-track"><div class="sb-fill" style="width:${Math.min(100, Number(it.level) || 85)}%"></div></div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");

  // Projects
  document.getElementById("workGrid").innerHTML = (state.projects || []).map((pr, idx) => {
    const hidden = activeFilter !== "all" && pr.category !== activeFilter;
    const bgStyle = pr.thumbUrl ? `style="background-image:url('${esc(pr.thumbUrl)}')"` : "";
    const isVid = pr.category === "video" || Boolean(pr.videoUrl);
    const ico = isVid
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17L17 7M7 7h10v10"/></svg>';
    return `
      <article class="work-card tilt-card ${hidden ? "hidden" : ""}" data-proj-idx="${idx}">
        <div class="work-thumb ${esc(pr.grad || "grad-1")}" ${bgStyle}>
          <span class="work-badge">${esc(pr.tag)}</span>
          <span class="work-status">${esc(pr.status || "Live")}</span>
          <div class="work-hover-icon">${ico}</div>
        </div>
        <div class="work-body">
          <div class="work-meta"><span>${esc((pr.stack || "").split("•")[0].trim())}</span><span>${esc((pr.specs || "").split("•")[0].trim())}</span></div>
          <h3>${esc(pr.title)}</h3>
          <p>${esc(pr.desc)}</p>
        </div>
      </article>
    `;
  }).join("");

  // Estimator
  const bases = state.estimator?.baseItems || [];
  if (selectedEstBaseIdx >= bases.length) selectedEstBaseIdx = 0;
  document.getElementById("estTypes").innerHTML = bases.map((b, i) => `
    <button type="button" class="est-choice ${i === selectedEstBaseIdx ? "active" : ""}" data-bidx="${i}">
      <strong>${esc(b.name)}</strong><span>₹${Number(b.price || 0).toLocaleString("en-IN")} base</span>
    </button>
  `).join("");

  document.getElementById("estAddons").innerHTML = (state.estimator?.addons || []).map((a, i) => `
    <label class="addon-pill">
      <input type="checkbox" data-aidx="${i}" ${a.defaultOn ? "checked" : ""} />
      <div><strong>${esc(a.name)}</strong><span>${esc(a.sub)} (+₹${Number(a.price || 0).toLocaleString("en-IN")})</span></div>
    </label>
  `).join("");
  recalcEstimator();

  // Pricing
  document.getElementById("pricingGrid").innerHTML = (state.pricing || []).map((pl) => `
    <div class="price-card tilt-card ${pl.featured ? "featured" : ""}">
      ${pl.featured ? '<span class="popular-badge">MOST POPULAR</span>' : ""}
      <span class="plan-tag">${esc(pl.tag)}</span>
      <h3>${esc(pl.name)}</h3>
      <div class="price-value">${esc(pl.price)} <span>${esc(pl.unit)}</span></div>
      <p class="plan-desc">${esc(pl.desc)}</p>
      <ul class="plan-features">${(pl.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <button class="btn ${pl.featured ? "btn-primary" : "btn-outline"} full-w book-plan-btn" data-plan="${esc(pl.name + " (" + pl.price + ")")}" type="button">Book on WhatsApp</button>
    </div>
  `).join("");

  // Reviews
  document.getElementById("reviewsGrid").innerHTML = (state.reviews || []).map((r) => `
    <div class="review-card tilt-card">
      <div>
        <div class="review-stars">${"&#9733;".repeat(Math.min(5, Math.max(1, Number(r.stars) || 5)))}</div>
        <p class="review-text">&ldquo;${esc(r.text)}&rdquo;</p>
      </div>
      <div class="review-author"><strong>${esc(r.author)}</strong><span>${esc(r.role)}</span></div>
    </div>
  `).join("");

  // FAQ
  document.getElementById("faqList").innerHTML = (state.faqs || []).map((f, i) => `
    <div class="faq-item ${i === 0 ? "open" : ""}">
      <button type="button" class="faq-q">${esc(f.q)}<span>+</span></button>
      <div class="faq-a"><p>${esc(f.a)}</p></div>
    </div>
  `).join("");

  // Contact & Socials
  const wa = cleanPhone(p.phone);
  const dPhone = document.getElementById("displayPhone");
  const dWa = document.getElementById("directWaBtn");
  const fWa = document.getElementById("floatingWa");
  if (wa) {
    const waUrl = `https://wa.me/${wa}?text=${encodeURIComponent("Hi " + (p.fullName || p.name) + "! Mujhe ek project discuss karna hai.")}`;
    dPhone.textContent = "+91 " + p.phone; dPhone.href = "tel:+91" + p.phone;
    dWa.href = waUrl; dWa.target = "_blank"; fWa.href = waUrl; fWa.target = "_blank";
  } else {
    dPhone.textContent = "Set in Owner CMS (5-tap logo)"; dPhone.href = "#contact";
    dWa.href = "#contact"; dWa.removeAttribute("target"); fWa.href = "#contact"; fWa.removeAttribute("target");
  }
  const dEmail = document.getElementById("displayEmail");
  if (p.email) { dEmail.textContent = p.email; dEmail.href = "mailto:" + p.email; }
  else { dEmail.textContent = "Set in Owner CMS (5-tap logo)"; dEmail.href = "#contact"; }

  const socials = [
    p.youtube ? { lbl: "YouTube (@tanmay3.0)", url: p.youtube } : null,
    p.instagram ? { lbl: "Instagram", url: p.instagram } : null,
    p.github ? { lbl: "GitHub", url: p.github } : null,
    p.fiverr ? { lbl: "Portfolio / Fiverr", url: p.fiverr } : null
  ].filter(Boolean);
  document.getElementById("socialLinksRow").innerHTML = socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" class="mini-btn">${esc(s.lbl)} &nearr;</a>`).join("");
  document.getElementById("footerRight").innerHTML = socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.lbl)}</a>`).join("<span>&bull;</span>");

  // AI Launcher & Quick Chips
  const aiLive = Boolean(state.ai && state.ai.enabled && state.ai.apiKey && state.ai.apiKey.trim().length > 8);
  document.getElementById("aiLauncherBtn").classList.toggle("section-hidden", !aiLive);
  document.getElementById("aiFabLabel").textContent = state.ai?.fabLabel || "Ask Tanmay AI";
  document.getElementById("aiBotTitle").textContent = state.ai?.botName || "Tanmay AI";
  document.getElementById("aiQuickChips").innerHTML = (state.ai?.quickChips || DEFAULT_DATA.ai.quickChips)
    .map((c) => `<button type="button" class="ai-chip" data-q="${esc(c.q)}">${esc(c.label)}</button>`).join("");
  if (aiHistory.length === 0) renderAiMessages();

  bindTiltCards();
}

function recalcEstimator() {
  const bases = state.estimator?.baseItems || [];
  const addons = state.estimator?.addons || [];
  const base = bases[selectedEstBaseIdx] || { name: "Custom Build", price: 0 };
  let total = Number(base.price || 0);
  const rows = [`<li><span>${esc(base.name)}</span><strong>₹${total.toLocaleString("en-IN")}</strong></li>`];
  const picked = [];
  document.querySelectorAll("#estAddons input:checked").forEach((inp) => {
    const a = addons[Number(inp.dataset.aidx)];
    if (!a) return;
    const pr = Number(a.price || 0);
    total += pr; picked.push(a.name);
    rows.push(`<li><span>+ ${esc(a.name)}</span><strong>₹${pr.toLocaleString("en-IN")}</strong></li>`);
  });
  document.getElementById("estTotalDisplay").textContent = "₹" + total.toLocaleString("en-IN");
  document.getElementById("estBreakdown").innerHTML = rows.join("");
  return { base: base.name, addons: picked, total };
}

function bindTiltCards() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".tilt-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    card.addEventListener("mousemove", (e) => {
      if (!state.design?.cardTilt) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

function renderAiMessages(typing = false) {
  const box = document.getElementById("aiMessages"); if (!box) return;
  const w = state.ai?.welcomeMsg || DEFAULT_DATA.ai.welcomeMsg;
  let html = `<div class="ai-msg bot">${formatAiText(w)}</div>`;
  html += aiHistory.map((m) => `<div class="ai-msg ${m.role === "user" ? "user" : "bot"}">${formatAiText(m.text)}</div>`).join("");
  if (typing) html += `<div class="ai-msg bot"><div class="ai-typing"><span></span><span></span><span></span></div></div>`;
  box.innerHTML = html; box.scrollTop = box.scrollHeight;
}

async function loadSiteData() {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) state = mergeWithDefaults(JSON.parse(raw)); } catch (_) {}
  const savedVoice = localStorage.getItem("tanmay_os_voice");
  voiceOn = savedVoice ? savedVoice !== "off" : (state.ai?.defaultVoice !== false);
  renderSite();

  const cloud = getCloudBaseUrl();
  if (cloud) {
    try {
      const res = await fetch(`${cloud}/tanmayPortfolio.json?t=${Date.now()}`);
      if (res.ok) {
        const data = await res.json();
        if (data) {
          state = mergeWithDefaults(data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderSite();
        }
      }
    } catch (_) {}
  }
}

// =========================================================================
// APP BOOTSTRAP
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  initNeuralCanvas();

  // Preloader
  const pre = document.getElementById("preloader");
  let prog = 0;
  const pt = setInterval(() => {
    prog += Math.floor(Math.random() * 25) + 16;
    if (prog >= 100) { prog = 100; clearInterval(pt); setTimeout(() => pre.classList.add("hide"), 140); }
    document.getElementById("loaderPercent").textContent = String(prog).padStart(2, "0") + "%";
    document.getElementById("loaderFill").style.width = prog + "%";
  }, 45);
  setTimeout(() => pre.classList.add("hide"), 1300);

  // Desktop Cursor
  if (window.matchMedia("(pointer: fine)").matches) {
    const dot = document.getElementById("cursorDot"), ring = document.getElementById("cursorRing");
    let rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener("mousemove", (e) => {
      if (state.design?.customCursor === false) return;
      mx = e.clientX; my = e.clientY; dot.style.opacity = "1"; ring.style.opacity = "1";
      dot.style.left = mx + "px"; dot.style.top = my + "px";
    });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.left = rx + "px"; ring.style.top = ry + "px"; requestAnimationFrame(loop); })();
  }

  // Mobile Nav Drawer
  const menuToggle = document.getElementById("menuToggle"), navLinks = document.getElementById("navLinks"), navBackdrop = document.getElementById("navBackdrop");
  const closeNav = () => { menuToggle.classList.remove("active"); navLinks.classList.remove("open"); navBackdrop.classList.remove("open"); };
  menuToggle.addEventListener("click", () => { const o = navLinks.classList.toggle("open"); menuToggle.classList.toggle("active", o); navBackdrop.classList.toggle("open", o); });
  navBackdrop.addEventListener("click", closeNav);
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));

  // Reveal Observer
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  // =========================================================================
  // REAL INTERACTIVE HERO TERMINAL
  // =========================================================================
  const termOut = document.getElementById("termOutput");
  const termInput = document.getElementById("termInput");

  function appendTerm(cmd, out, isOk = false) {
    if (cmd) { const d = document.createElement("div"); d.className = "t-cmd"; d.textContent = "$ " + cmd; termOut.appendChild(d); }
    const o = document.createElement("div"); o.className = "t-out" + (isOk ? " t-ok" : ""); o.textContent = out; termOut.appendChild(o);
    termOut.scrollTop = termOut.scrollHeight;
  }

  function runTerminalCmd(raw) {
    const cmd = String(raw || "").trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") { termOut.innerHTML = ""; return; }
    if (cmd === "help") {
      appendTerm(cmd, "Commands: whoami | projects | skills | quote | contact | matrix | clear");
    } else if (cmd === "whoami") {
      appendTerm(cmd, `${state.profile.fullName} — ${state.profile.location}\nStatus: ${state.statusText}\n${state.profile.bio}`, true);
    } else if (cmd === "projects") {
      const list = (state.projects || []).map((p, i) => `  [${i+1}] ${p.title} (${p.tag})`).join("\n");
      appendTerm(cmd, "Shipped Builds:\n" + list);
    } else if (cmd === "skills") {
      const list = (state.skills || []).map((s) => `  • ${s.group}: ${(s.items || []).map((x) => x.name).join(", ")}`).join("\n");
      appendTerm(cmd, "Capability Stack:\n" + list);
    } else if (cmd === "quote") {
      appendTerm(cmd, "Scrolling to Live Quote Engine...", true);
      document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd === "contact") {
      appendTerm(cmd, `Phone: ${state.profile.phone ? "+91 " + state.profile.phone : "Contact Form"}\nEmail: ${state.profile.email || "Contact Form"}\nYouTube: ${state.profile.youtube}`);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd === "matrix") {
      matrixBoostUntil = Date.now() + 4500;
      appendTerm(cmd, "⚡ NEURAL OVERDRIVE ACTIVATED (4.5s) — Particle velocity 2.8x!", true);
    } else if (cmd === "admin" || cmd === "sudo") {
      appendTerm(cmd, "Authenticating owner...", true);
      openPinGate();
    } else {
      appendTerm(cmd, `Command '${cmd}' not found. Type 'help' to see available commands.`);
    }
  }

  document.getElementById("termForm").addEventListener("submit", (e) => { e.preventDefault(); runTerminalCmd(termInput.value); termInput.value = ""; });
  document.getElementById("termQuickBtns").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) runTerminalCmd(b.dataset.cmd); });

  // Filter, Estimator, FAQ, Pricing, Contact
  document.getElementById("filterBar").addEventListener("click", (e) => {
    const b = e.target.closest(".filter-btn"); if (!b) return;
    document.querySelectorAll(".filter-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); activeFilter = b.dataset.filter; renderSite();
  });
  document.getElementById("estTypes").addEventListener("click", (e) => {
    const b = e.target.closest(".est-choice"); if (!b) return;
    selectedEstBaseIdx = Number(b.dataset.bidx);
    document.querySelectorAll(".est-choice").forEach((x) => x.classList.toggle("active", x === b));
    recalcEstimator();
  });
  document.getElementById("estAddons").addEventListener("change", recalcEstimator);
  document.getElementById("sendEstimateBtn").addEventListener("click", () => {
    const q = recalcEstimator();
    openWhatsApp(`Hi ${state.profile.fullName}! Maine aapki site par live quote banaya:\n\n• System: ${q.base}\n• Add-ons: ${q.addons.length ? q.addons.join(", ") : "None"}\n• Estimated Total: ₹${q.total.toLocaleString("en-IN")}`);
  });

  document.getElementById("faqList").addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-q"); if (!btn) return;
    btn.parentElement.classList.toggle("open");
  });
  document.getElementById("pricingGrid").addEventListener("click", (e) => {
    const b = e.target.closest(".book-plan-btn"); if (b) openWhatsApp(`Hi ${state.profile.fullName}! Mujhe "${b.dataset.plan}" plan book karna hai.`);
  });
  document.getElementById("copyPhoneBtn").addEventListener("click", () => copyText(state.profile.phone));
  document.getElementById("copyEmailBtn").addEventListener("click", () => copyText(state.profile.email));

  const getBrief = () => {
    const name = document.getElementById("clientName").value.trim(), type = document.getElementById("projectType").value,
          budget = document.getElementById("projectBudget").value.trim() || "Flexible", details = document.getElementById("projectDetails").value.trim();
    if (!name || !details) { showToast("Apna naam aur project details fill karein."); return null; }
    return { name, type, budget, details };
  };
  document.getElementById("briefForm").addEventListener("submit", (e) => {
    e.preventDefault(); const d = getBrief(); if (!d) return;
    openWhatsApp(`Hi ${state.profile.fullName}! New Project Brief:\n\n*Name:* ${d.name}\n*Category:* ${d.type}\n*Budget:* ${d.budget}\n*Details:* ${d.details}`);
  });
  document.getElementById("sendEmailBtn").addEventListener("click", () => {
    const d = getBrief(); if (!d) return;
    if (!state.profile.email) { showToast("Owner CMS mein apna Email save karein!"); return; }
    window.location.href = `mailto:${state.profile.email}?subject=${encodeURIComponent("Project Brief - " + d.type)}&body=${encodeURIComponent(`Name: ${d.name}\nCategory: ${d.type}\nBudget: ${d.budget}\n\n${d.details}`)}`;
  });

  // Dual Project Modal
  const pModal = document.getElementById("projectModal"), pMount = document.getElementById("modalPlayerMount"), pFall = document.getElementById("modalFallback");
  const openProjectModal = (pr) => {
    document.getElementById("modalTag").textContent = pr.tag;
    document.getElementById("modalTechBadge").textContent = pr.stack;
    document.getElementById("modalTitle").textContent = pr.title;
    document.getElementById("modalDesc").textContent = pr.desc;
    document.getElementById("modalStack").textContent = pr.stack;
    document.getElementById("modalSpecs").textContent = pr.specs;
    document.getElementById("modalCat").textContent = (pr.category || "").toUpperCase();
    const lBtn = document.getElementById("modalLiveLink"), gBtn = document.getElementById("modalGithubLink");
    lBtn.classList.toggle("section-hidden", !pr.liveUrl); if (pr.liveUrl) lBtn.href = pr.liveUrl;
    gBtn.classList.toggle("section-hidden", !pr.githubUrl); if (pr.githubUrl) gBtn.href = pr.githubUrl;
    const wa = cleanPhone(state.profile.phone);
    const mb = document.getElementById("modalBookLink"); if (wa) { mb.href = `https://wa.me/${wa}?text=${encodeURIComponent("Hi " + state.profile.fullName + "! Mujhe '" + pr.title + "' jaisa project banwana hai.")}`; mb.target = "_blank"; mb.onclick = null; } else { mb.href = "#contact"; mb.removeAttribute("target"); mb.onclick = closeProjectModal; }
    const emb = buildEmbedHtml(pr.videoUrl);
    if (emb) { pMount.innerHTML = emb; pMount.classList.add("active"); pFall.style.display = "none"; }
    else { pMount.innerHTML = ""; pMount.classList.remove("active"); pFall.style.display = "flex"; }
    pModal.classList.add("open"); pModal.setAttribute("aria-hidden", "false");
  };
  const closeProjectModal = () => { pModal.classList.remove("open"); pModal.setAttribute("aria-hidden", "true"); pMount.innerHTML = ""; pMount.classList.remove("active"); };
  document.getElementById("workGrid").addEventListener("click", (e) => { const c = e.target.closest(".work-card"); if (c) { const pr = state.projects[Number(c.dataset.projIdx)]; if (pr) openProjectModal(pr); } });
  document.getElementById("closeModalBtn").addEventListener("click", closeProjectModal);
  pModal.addEventListener("click", (e) => { if (e.target === pModal) closeProjectModal(); });

  // =========================================================================
  // SPOTLIGHT COMMAND PALETTE (Ctrl+K)
  // =========================================================================
  const cmdModal = document.getElementById("cmdModal"), cmdInput = document.getElementById("cmdInput"), cmdList = document.getElementById("cmdList");
  const CMD_ACTIONS = [
    { name: "Jump to Projects", hint: "#work", run: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Open Live Quote Calculator", hint: "#estimator", run: () => document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "View Skills Matrix", hint: "#skills", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "View Pricing Packages", hint: "#pricing", run: () => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Hire / Direct Contact", hint: "#contact", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Launch Tanmay AI Assistant", hint: "AI", run: () => { if (!document.getElementById("aiLauncherBtn").classList.contains("section-hidden")) toggleAiWindow(true); else showToast("AI Key not activated yet."); } },
    { name: "Trigger Neural Matrix Overdrive", hint: "FX", run: () => { matrixBoostUntil = Date.now() + 4500; showToast("Neural Overdrive Activated!"); } },
    { name: "Switch Theme: Cyber Cyan", hint: "Theme", run: () => { state.design.useCustomColors = false; state.design.theme = "cyan"; applyDesignSettings(); } },
    { name: "Switch Theme: Matrix Green", hint: "Theme", run: () => { state.design.useCustomColors = false; state.design.theme = "emerald"; applyDesignSettings(); } },
    { name: "Switch Theme: Neon Violet", hint: "Theme", run: () => { state.design.useCustomColors = false; state.design.theme = "violet"; applyDesignSettings(); } }
  ];
  function renderCmdList(q = "") {
    const f = CMD_ACTIONS.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));
    cmdList.innerHTML = f.map((a, i) => `<button type="button" class="cmd-item" data-ci="${CMD_ACTIONS.indexOf(a)}">${esc(a.name)}<span>${esc(a.hint)}</span></button>`).join("");
  }
  const openCmd = () => { cmdInput.value = ""; renderCmdList(""); cmdModal.classList.add("open"); setTimeout(() => cmdInput.focus(), 100); };
  const closeCmd = () => cmdModal.classList.remove("open");
  document.getElementById("cmdTriggerBtn").addEventListener("click", openCmd);
  document.getElementById("closeCmdBtn").addEventListener("click", closeCmd);
  cmdModal.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });
  cmdInput.addEventListener("input", (e) => renderCmdList(e.target.value));
  cmdList.addEventListener("click", (e) => { const b = e.target.closest(".cmd-item"); if (!b) return; closeCmd(); CMD_ACTIONS[Number(b.dataset.ci)]?.run(); });

  // =========================================================================
  // AI CHAT WIDGET
  // =========================================================================
  const aiWin = document.getElementById("aiChatWindow"), aiInp = document.getElementById("aiUserInput"), aiSend = document.getElementById("aiSendBtn"), aiVBtn = document.getElementById("aiVoiceBtn");
  const syncVBtn = () => {
    const l = aiVBtn.querySelector(".v-lbl"); if (l) l.textContent = voiceOn ? "ON" : "OFF";
    aiVBtn.classList.toggle("ai-voice-on", voiceOn); aiVBtn.classList.toggle("ai-voice-off", !voiceOn);
  };
  aiVBtn.addEventListener("click", () => { voiceOn = !voiceOn; localStorage.setItem("tanmay_os_voice", voiceOn ? "on" : "off"); if (!voiceOn) stopAiVoice(); syncVBtn(); });

  const toggleAiWindow = (force) => {
    const o = typeof force === "boolean" ? force : !aiWin.classList.contains("open");
    aiWin.classList.toggle("open", o); aiWin.setAttribute("aria-hidden", String(!o));
    if (!o) stopAiVoice(); else { syncVBtn(); renderAiMessages(); setTimeout(() => aiInp.focus(), 140); }
  };
  document.getElementById("aiLauncherBtn").addEventListener("click", () => toggleAiWindow());
  document.getElementById("aiCloseBtn").addEventListener("click", () => toggleAiWindow(false));
  document.getElementById("aiClearBtn").addEventListener("click", () => { stopAiVoice(); aiHistory = []; renderAiMessages(); });

  async function sendAiQ(txt) {
    const q = (txt || "").trim(); if (!q || aiBusy) return;
    unlockMobileSpeech(); aiBusy = true; aiSend.disabled = true; aiInp.value = "";
    aiHistory.push({ role: "user", text: q });
    if (aiHistory.length > 14) aiHistory = aiHistory.slice(-14);
    renderAiMessages(true);
    try {
      const r = await callAiProvider(state.ai, aiHistory);
      aiHistory.push({ role: "assistant", text: r }); speakAiText(r);
    } catch (_) {
      const fb = instantStudioBackup(aiHistory);
      aiHistory.push({ role: "assistant", text: fb }); speakAiText(fb);
    } finally { aiBusy = false; aiSend.disabled = false; renderAiMessages(false); }
  }
  document.getElementById("aiChatForm").addEventListener("submit", (e) => { e.preventDefault(); sendAiQ(aiInp.value); });
  document.getElementById("aiQuickChips").addEventListener("click", (e) => { const c = e.target.closest(".ai-chip"); if (c) sendAiQ(c.dataset.q); });

  // =========================================================================
  // HIDDEN GOD-MODE CMS GATE & MOBILE BACK BUTTON FIX
  // =========================================================================
  const pinModal = document.getElementById("pinModal"), pinInput = document.getElementById("pinInput"), adminOverlay = document.getElementById("adminOverlay");
  const openPinGate = window.tanmayOpenPin = () => { pinInput.value = ""; pinModal.classList.add("open"); setTimeout(() => pinInput.focus(), 110); };
  const closePinGate = () => pinModal.classList.remove("open");

  /* SECRET_LOGO_FIX_V2_START */
  let taps = 0, tapT, holdT;
  const secretLogoEl = document.getElementById("secretLogo");
  if (secretLogoEl) {
    secretLogoEl.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      taps++;
      clearTimeout(tapT);
      if (taps >= 5) {
        taps = 0;
        openPinGate();
      } else {
        tapT = setTimeout(() => { taps = 0; }, 3000);
      }
    });
    secretLogoEl.addEventListener("touchstart", () => {
      clearTimeout(holdT);
      holdT = setTimeout(() => { taps = 0; openPinGate(); }, 1800);
    }, { passive: true });
    ["touchend", "touchcancel", "touchmove"].forEach((ev) => {
      secretLogoEl.addEventListener(ev, () => clearTimeout(holdT), { passive: true });
    });
  }
  /* SECRET_LOGO_FIX_V2_END */
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (state.sections.cmdPalette !== false) openCmd(); }
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") { e.preventDefault(); openPinGate(); }
    if (e.key === "Escape") { closeCmd(); closeProjectModal(); closePinGate(); toggleAiWindow(false); }
  });
  if (window.location.hash === "#tanmay-os") { history.replaceState(null, "", window.location.pathname); setTimeout(openPinGate, 450); }
  document.getElementById("closePinBtn").addEventListener("click", closePinGate);
  document.getElementById("pinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (pinInput.value.trim() === String(state.pin || "4545")) { closePinGate(); openAdmin(); }
    else { showToast("Wrong PIN!"); pinInput.value = ""; }
  });

  // Mobile Back Button Handler (Never exits website when an overlay is open)
  const overlays = [
    { id: "pinModal", closeId: "closePinBtn" },
    { id: "adminOverlay", closeId: "closeAdminBtn" },
    { id: "cmdModal", closeId: "closeCmdBtn" },
    { id: "projectModal", closeId: "closeModalBtn" },
    { id: "aiChatWindow", closeId: "aiCloseBtn" }
  ];
  const openMap = new Map(); let depth = 0, fromPop = false, skipPop = false;
  const mo = new MutationObserver((ms) => {
    ms.forEach((m) => {
      const el = m.target, was = openMap.get(el) || false, now = el.classList.contains("open");
      if (was === now) return; openMap.set(el, now);
      if (now) { depth++; try { history.pushState({ osOv: el.id }, ""); } catch (_) {} }
      else if (!fromPop && depth > 0) { depth--; skipPop = true; try { history.back(); } catch (_) { skipPop = false; } setTimeout(() => { skipPop = false; }, 300); }
    });
  });
  overlays.forEach(({ id }) => { const el = document.getElementById(id); if (el) { openMap.set(el, false); mo.observe(el, { attributes: true, attributeFilter: ["class"] }); } });
  window.addEventListener("popstate", () => {
    if (skipPop) { skipPop = false; return; }
    for (const item of overlays) {
      const el = document.getElementById(item.id);
      if (el && el.classList.contains("open")) {
        fromPop = true; depth = Math.max(0, depth - 1); stopAiVoice();
        document.getElementById(item.closeId)?.click();
        setTimeout(() => { fromPop = false; }, 120); return;
      }
    }
  });

  // =========================================================================
  // 8-TAB GOD-MODE OWNER CMS LOGIC
  // =========================================================================
  let draft = null;
  function openAdmin() { draft = deepClone(state); fillAdminUI(); adminOverlay.classList.add("open"); document.body.style.overflow = "hidden"; }
  function closeAdmin() { adminOverlay.classList.remove("open"); document.body.style.overflow = ""; }
  document.getElementById("closeAdminBtn").addEventListener("click", closeAdmin);

  document.getElementById("adminTabs").addEventListener("click", (e) => {
    const b = e.target.closest(".admin-tab"); if (!b) return;
    document.querySelectorAll(".admin-tab").forEach((x) => x.classList.remove("active"));
    document.querySelectorAll(".admin-panel").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); document.getElementById(b.dataset.tab).classList.add("active");
  });

  const NON_GEM = {
    groq: [{ id:"auto", label:"Auto (Fast Llama)" }, { id:"llama-3.3-70b-versatile", label:"Llama 3.3 70B" }, { id:"llama-3.1-8b-instant", label:"Llama 3.1 8B Instant" }],
    openrouter: [{ id:"auto", label:"Auto (Free)" }, { id:"google/gemini-2.0-flash-exp:free", label:"Gemini 2.0 Flash (Free)" }]
  };
  function fillModelSel(items, desired) {
    const sel = document.getElementById("admAiModel");
    sel.innerHTML = items.map((m) => `<option value="${esc(m.id)}">${esc(m.label)}</option>`).join("");
    sel.value = items.some((m) => m.id === desired) ? desired : "auto";
  }
  async function syncModels(force = false, msg = false) {
    const prov = document.getElementById("admAiProvider").value, key = document.getElementById("admAiKey").value.trim(),
          des = document.getElementById("admAiModel").value || draft?.ai?.model || "auto";
    if (prov !== "gemini") { fillModelSel(NON_GEM[prov], des); return; }
    const base = [{ id:"auto", label:"Auto (Google Live Fast)" }];
    if (!key) { fillModelSel(base, "auto"); return; }
    const btn = document.getElementById("refreshModelsBtn"); btn.textContent = "...";
    try {
      const live = await fetchLiveGeminiModels(key, force);
      fillModelSel([...base, ...live.map((m) => ({ id: m.id, label: `${m.label} (${m.id})` }))], des);
      if (msg) showToast(`${live.length} live models loaded!`);
    } catch (e) { fillModelSel(base, "auto"); if (msg) showToast("Sync error: " + e.message); }
    finally { btn.textContent = "Sync"; }
  }

  function fillAdminUI() {
    const d = draft.design, s = draft.sections, p = draft.profile, a = draft.ai;
    // Tab 1: Design
    document.querySelectorAll(".theme-chip").forEach((c) => c.classList.toggle("active", c.dataset.pickTheme === d.theme));
    document.getElementById("admUseCustomColors").checked = !!d.useCustomColors;
    document.getElementById("admColor1").value = d.customAccent || "#06b6d4";
    document.getElementById("admColor2").value = d.customAccent2 || "#3b82f6";
    document.getElementById("admFontStyle").value = d.fontStyle || "tech";
    document.getElementById("admRadius").value = d.radius || 20;
    document.getElementById("radiusVal").textContent = (d.radius || 20) + "px";
    document.getElementById("admBannerOn").checked = !!d.bannerOn;
    document.getElementById("admBannerText").value = d.bannerText || "";
    document.getElementById("admBannerUrl").value = d.bannerUrl || "";
    document.getElementById("admParticles").checked = d.particles !== false;
    document.getElementById("admTilt").checked = d.cardTilt !== false;
    document.getElementById("admCursor").checked = d.customCursor !== false;
    document.getElementById("togCmd").checked = s.cmdPalette !== false;
    document.getElementById("togTerminal").checked = s.terminal !== false;
    document.getElementById("togMarquee").checked = s.marquee !== false;
    document.getElementById("togSkills").checked = s.skills !== false;
    document.getElementById("togProjects").checked = s.projects !== false;
    document.getElementById("togEstimator").checked = s.estimator !== false;
    document.getElementById("togPricing").checked = s.pricing !== false;
    document.getElementById("togReviews").checked = s.reviews !== false;
    document.getElementById("togFaq").checked = s.faq !== false;
    document.getElementById("togWa").checked = s.floatingWa !== false;
    document.getElementById("admStatusPreset").value = draft.statusPreset || "available";
    document.getElementById("admStatusText").value = draft.statusText || "";
    document.getElementById("admPin").value = draft.pin || "4545";

    // Tab 2: Identity
    document.getElementById("admName").value = p.name || "";
    document.getElementById("admFullName").value = p.fullName || "";
    document.getElementById("admPhone").value = p.phone || "";
    document.getElementById("admEmail").value = p.email || "";
    document.getElementById("admLocation").value = p.location || "";
    document.getElementById("admHeadline").value = p.headline || "";
    document.getElementById("admHighlight").value = p.highlight || "";
    document.getElementById("admBio").value = p.bio || "";
    document.getElementById("admCta1").value = p.cta1Text || "";
    document.getElementById("admCta2").value = p.cta2Text || "";
    document.getElementById("admTermIntro").value = p.termIntro || "";
    document.getElementById("admContactLead").value = p.contactLead || "";
    document.getElementById("admYt").value = p.youtube || "";
    document.getElementById("admInsta").value = p.instagram || "";
    document.getElementById("admGithub").value = p.github || "";
    document.getElementById("admFiverr").value = p.fiverr || "";

    // Tab 3: Marquee
    document.getElementById("admMarquee").value = (draft.marquee || []).join(", ");

    // Tab 7: AI
    document.getElementById("admAiEnabled").checked = a.enabled !== false;
    document.getElementById("admAiDefaultVoice").checked = a.defaultVoice !== false;
    document.getElementById("admAiProvider").value = a.provider || "gemini";
    document.getElementById("admAiKey").value = a.apiKey || "";
    document.getElementById("admAiBotName").value = a.botName || "Tanmay AI";
    document.getElementById("admAiFabLabel").value = a.fabLabel || "Ask Tanmay AI";
    document.getElementById("admAiWelcome").value = a.welcomeMsg || "";
    document.getElementById("admAiChips").value = (a.quickChips || []).map((c) => `${c.label} | ${c.q}`).join("\n");
    document.getElementById("admAiNotes").value = a.customNotes || "";
    fillModelSel([{ id:"auto", label:"Auto (Best Live Fast)" }], a.model || "auto");
    syncModels(false, false);
    updateAiStatusBadge();

    // Tab 8: Cloud
    const cb = getCloudBaseUrl();
    document.getElementById("admFirebaseUrl").value = cb;
    document.getElementById("cloudStatus").textContent = cb ? `Connected Live Cloud: ${cb}` : "Local Mode";

    renderAdmStats(); renderAdmSkills(); renderAdmProjects();
    renderAdmEstBase(); renderAdmEstAddons(); renderAdmPricing();
    renderAdmReviews(); renderAdmFaqs();
  }

  function updateAiStatusBadge() {
    const b = document.getElementById("aiAdminStatusBadge"), on = document.getElementById("admAiEnabled").checked, k = document.getElementById("admAiKey").value.trim();
    b.textContent = (on && k.length > 8) ? "ACTIVE" : (!k ? "ADD KEY" : "OFF");
  }

  // Live Design Preview inside Admin
  document.getElementById("themePicker").addEventListener("click", (e) => {
    const c = e.target.closest(".theme-chip"); if (!c) return;
    draft.design.theme = c.dataset.pickTheme;
    document.documentElement.setAttribute("data-theme", draft.design.theme);
    document.querySelectorAll(".theme-chip").forEach((x) => x.classList.toggle("active", x === c));
  });
  document.getElementById("admRadius").addEventListener("input", (e) => {
    document.getElementById("radiusVal").textContent = e.target.value + "px";
    document.documentElement.style.setProperty("--radius", e.target.value + "px");
  });
  document.getElementById("admAiProvider").addEventListener("change", () => syncModels(false, false));
  document.getElementById("refreshModelsBtn").addEventListener("click", () => syncModels(true, true));
  document.getElementById("admAiEnabled").addEventListener("change", updateAiStatusBadge);
  document.getElementById("admAiKey").addEventListener("input", updateAiStatusBadge);
  document.getElementById("toggleKeyVisBtn").addEventListener("click", (e) => {
    const i = document.getElementById("admAiKey"); const sh = i.type === "password"; i.type = sh ? "text" : "password"; e.target.textContent = sh ? "Hide" : "Show";
  });
  document.getElementById("testAiKeyBtn").addEventListener("click", async () => {
    const out = document.getElementById("aiTestResult");
    const cfg = { provider: document.getElementById("admAiProvider").value, model: document.getElementById("admAiModel").value, apiKey: document.getElementById("admAiKey").value.trim() };
    if (!cfg.apiKey) { out.textContent = "Pehle API Key paste karein!"; return; }
    out.textContent = "Testing live...";
    try { const r = await callAiProvider(cfg, [{ role: "user", text: "Say 'Connected!' in 2 words." }]); out.textContent = `SUCCESS! ${r}`; showToast("AI Key working!"); }
    catch (e) { out.textContent = "ERROR: " + e.message; }
  });

  // --- Dynamic Admin List Renderers & Collectors ---
  function renderAdmStats() {
    document.getElementById("admStatsList").innerHTML = (draft.profile.stats || []).map((s, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>Stat #${i+1}</strong><button type="button" class="mini-btn danger del-st" data-i="${i}">Delete</button></div>
      <div class="adm-grid-2"><input class="adm-input st-n" value="${esc(s.num)}" placeholder="15+" /><input class="adm-input st-l" value="${esc(s.label)}" placeholder="Projects Done" /></div></div>
    `).join("");
  }
  function collectStats() {
    const els = document.querySelectorAll("#admStatsList .adm-item"); if (!els.length) return;
    draft.profile.stats = Array.from(els).map((c) => ({ num: c.querySelector(".st-n").value.trim(), label: c.querySelector(".st-l").value.trim() }));
  }
  document.getElementById("addStatBtn").addEventListener("click", () => { collectStats(); draft.profile.stats.push({ num:"100%", label:"New Stat" }); renderAdmStats(); });
  document.getElementById("admStatsList").addEventListener("click", (e) => { const b = e.target.closest(".del-st"); if (!b) return; collectStats(); draft.profile.stats.splice(Number(b.dataset.i), 1); renderAdmStats(); });

  function renderAdmSkills() {
    document.getElementById("admSkillsList").innerHTML = (draft.skills || []).map((sg, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>Skill Group #${i+1}</strong><button type="button" class="mini-btn danger del-sk" data-i="${i}">Delete</button></div>
      <div class="adm-grid-2"><input class="adm-input sk-g" value="${esc(sg.group)}" placeholder="Group Title" /><input class="adm-input sk-b" value="${esc(sg.badge)}" placeholder="Badge (CORE)" /></div>
      <input class="adm-input sk-d" value="${esc(sg.desc)}" placeholder="Short description" />
      <textarea class="adm-input sk-i" rows="3" placeholder="Skill Name | Percent (one per line)">${esc((sg.items || []).map((x) => `${x.name} | ${x.level}`).join("\n"))}</textarea></div>
    `).join("");
  }
  function collectSkills() {
    const els = document.querySelectorAll("#admSkillsList .adm-item"); if (!els.length) return;
    draft.skills = Array.from(els).map((c, idx) => ({
      id: draft.skills[idx]?.id || "sk" + Date.now() + idx,
      group: c.querySelector(".sk-g").value.trim(), badge: c.querySelector(".sk-b").value.trim(), desc: c.querySelector(".sk-d").value.trim(),
      items: c.querySelector(".sk-i").value.split("\n").map((ln) => { const [n, lv] = ln.split("|"); return n && n.trim() ? { name: n.trim(), level: Number(lv) || 85 } : null; }).filter(Boolean)
    }));
  }
  document.getElementById("addSkillGroupBtn").addEventListener("click", () => { collectSkills(); draft.skills.push({ id:"sk"+Date.now(), group:"New Capability", badge:"PRO", desc:"Description...", items:[{ name:"Skill 1", level:90 }] }); renderAdmSkills(); });
  document.getElementById("admSkillsList").addEventListener("click", (e) => { const b = e.target.closest(".del-sk"); if (!b) return; collectSkills(); draft.skills.splice(Number(b.dataset.i), 1); renderAdmSkills(); });

  function renderAdmProjects() {
    document.getElementById("admProjectsList").innerHTML = (draft.projects || []).map((pr, i) => `
      <div class="adm-item">
        <div class="adm-item-head">
          <strong>Project #${i+1}</strong>
          <div class="flex-row">
            <button type="button" class="mini-btn mv-up" data-i="${i}" title="Move Up">&uarr;</button>
            <button type="button" class="mini-btn mv-dn" data-i="${i}" title="Move Down">&darr;</button>
            <button type="button" class="mini-btn danger del-pr" data-i="${i}">Delete</button>
          </div>
        </div>
        <div class="adm-grid-2">
          <input class="adm-input p-ti" value="${esc(pr.title)}" placeholder="Title" />
          <select class="adm-input p-ca"><option value="web" ${pr.category==="web"?"selected":""}>Web &amp; Apps</option><option value="ai" ${pr.category==="ai"?"selected":""}>AI &amp; Python</option><option value="client" ${pr.category==="client"?"selected":""}>Client Work</option><option value="video" ${pr.category==="video"?"selected":""}>Video Edits</option></select>
        </div>
        <div class="adm-grid-3">
          <input class="adm-input p-tg" value="${esc(pr.tag)}" placeholder="Badge" />
          <input class="adm-input p-st" value="${esc(pr.status)}" placeholder="Status" />
          <select class="adm-input p-gr"><option value="grad-1" ${pr.grad==="grad-1"?"selected":""}>Cyan</option><option value="grad-2" ${pr.grad==="grad-2"?"selected":""}>Violet</option><option value="grad-3" ${pr.grad==="grad-3"?"selected":""}>Emerald</option><option value="grad-4" ${pr.grad==="grad-4"?"selected":""}>Amber</option><option value="grad-5" ${pr.grad==="grad-5"?"selected":""}>Crimson</option><option value="grad-6" ${pr.grad==="grad-6"?"selected":""}>Blue</option></select>
        </div>
        <div class="adm-grid-3">
          <input class="adm-input p-lv" value="${esc(pr.liveUrl)}" placeholder="Live Website URL" />
          <input class="adm-input p-gh" value="${esc(pr.githubUrl)}" placeholder="GitHub Repo URL" />
          <input class="adm-input p-vd" value="${esc(pr.videoUrl)}" placeholder="YouTube/Drive Video URL" />
        </div>
        <div class="adm-grid-3">
          <input class="adm-input p-sk" value="${esc(pr.stack)}" placeholder="Tech Stack" />
          <input class="adm-input p-sp" value="${esc(pr.specs)}" placeholder="Highlights" />
          <input class="adm-input p-th" value="${esc(pr.thumbUrl)}" placeholder="Cover Image URL (Optional)" />
        </div>
        <textarea class="adm-input p-ds" rows="2" placeholder="Description">${esc(pr.desc)}</textarea>
      </div>
    `).join("");
  }
  function collectProjects() {
    const els = document.querySelectorAll("#admProjectsList .adm-item"); if (!els.length) return;
    draft.projects = Array.from(els).map((c, idx) => ({
      id: draft.projects[idx]?.id || "p"+Date.now()+idx,
      title: c.querySelector(".p-ti").value.trim(), category: c.querySelector(".p-ca").value,
      tag: c.querySelector(".p-tg").value.trim() || "PROJECT", status: c.querySelector(".p-st").value.trim() || "Live",
      grad: c.querySelector(".p-gr").value, liveUrl: c.querySelector(".p-lv").value.trim(),
      githubUrl: c.querySelector(".p-gh").value.trim(), videoUrl: c.querySelector(".p-vd").value.trim(),
      stack: c.querySelector(".p-sk").value.trim(), specs: c.querySelector(".p-sp").value.trim(),
      thumbUrl: c.querySelector(".p-th").value.trim(), desc: c.querySelector(".p-ds").value.trim()
    }));
  }
  document.getElementById("addProjectBtn").addEventListener("click", () => { collectProjects(); draft.projects.unshift({ id:"p"+Date.now(), category:"web", tag:"NEW", title:"New Project", status:"Live", stack:"JS • Firebase", specs:"Custom", grad:"grad-1", liveUrl:"", githubUrl:"", videoUrl:"", thumbUrl:"", desc:"" }); renderAdmProjects(); });
  document.getElementById("admProjectsList").addEventListener("click", (e) => {
    const del = e.target.closest(".del-pr"), up = e.target.closest(".mv-up"), dn = e.target.closest(".mv-dn");
    if (!del && !up && !dn) return;
    collectProjects();
    if (del) draft.projects.splice(Number(del.dataset.i), 1);
    if (up) { const i = Number(up.dataset.i); if (i > 0) [draft.projects[i-1], draft.projects[i]] = [draft.projects[i], draft.projects[i-1]]; }
    if (dn) { const i = Number(dn.dataset.i); if (i < draft.projects.length - 1) [draft.projects[i+1], draft.projects[i]] = [draft.projects[i], draft.projects[i+1]]; }
    renderAdmProjects();
  });

  function renderAdmEstBase() {
    document.getElementById("admEstBaseList").innerHTML = (draft.estimator.baseItems || []).map((b, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>Base Option #${i+1}</strong><button type="button" class="mini-btn danger del-eb" data-i="${i}">Delete</button></div>
      <div class="adm-grid-2"><input class="adm-input eb-n" value="${esc(b.name)}" placeholder="Service Name" /><input type="number" class="adm-input eb-p" value="${Number(b.price)||0}" placeholder="Price in INR" /></div></div>
    `).join("");
  }
  function collectEstBase() {
    const els = document.querySelectorAll("#admEstBaseList .adm-item"); if (!els.length) return;
    draft.estimator.baseItems = Array.from(els).map((c, idx) => ({ id:"eb"+idx, name: c.querySelector(".eb-n").value.trim(), price: Number(c.querySelector(".eb-p").value) || 0 }));
  }
  document.getElementById("addEstBaseBtn").addEventListener("click", () => { collectEstBase(); draft.estimator.baseItems.push({ id:"eb"+Date.now(), name:"New Service", price:1500 }); renderAdmEstBase(); });
  document.getElementById("admEstBaseList").addEventListener("click", (e) => { const b = e.target.closest(".del-eb"); if (!b) return; collectEstBase(); draft.estimator.baseItems.splice(Number(b.dataset.i), 1); renderAdmEstBase(); });

  function renderAdmEstAddons() {
    document.getElementById("admEstAddonList").innerHTML = (draft.estimator.addons || []).map((a, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>Module #${i+1}</strong><div class="flex-row"><label style="font-size:0.75rem"><input type="checkbox" class="ea-d" ${a.defaultOn?"checked":""} /> Pre-selected</label><button type="button" class="mini-btn danger del-ea" data-i="${i}">Delete</button></div></div>
      <div class="adm-grid-3"><input class="adm-input ea-n" value="${esc(a.name)}" placeholder="Module Name" /><input class="adm-input ea-s" value="${esc(a.sub)}" placeholder="Subtitle" /><input type="number" class="adm-input ea-p" value="${Number(a.price)||0}" placeholder="Price INR" /></div></div>
    `).join("");
  }
  function collectEstAddons() {
    const els = document.querySelectorAll("#admEstAddonList .adm-item"); if (!els.length) return;
    draft.estimator.addons = Array.from(els).map((c, idx) => ({ id:"ea"+idx, name: c.querySelector(".ea-n").value.trim(), sub: c.querySelector(".ea-s").value.trim(), price: Number(c.querySelector(".ea-p").value) || 0, defaultOn: c.querySelector(".ea-d").checked }));
  }
  document.getElementById("addEstAddonBtn").addEventListener("click", () => { collectEstAddons(); draft.estimator.addons.push({ id:"ea"+Date.now(), name:"New Add-on", sub:"Extra feature", price:500, defaultOn:false }); renderAdmEstAddons(); });
  document.getElementById("admEstAddonList").addEventListener("click", (e) => { const b = e.target.closest(".del-ea"); if (!b) return; collectEstAddons(); draft.estimator.addons.splice(Number(b.dataset.i), 1); renderAdmEstAddons(); });

  function renderAdmPricing() {
    document.getElementById("admPricingList").innerHTML = (draft.pricing || []).map((pl, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>Plan #${i+1}</strong><div class="flex-row"><label style="font-size:0.75rem"><input type="checkbox" class="pl-f" ${pl.featured?"checked":""} /> Popular</label><button type="button" class="mini-btn danger del-pl" data-i="${i}">Delete</button></div></div>
      <div class="adm-grid-3"><input class="adm-input pl-tg" value="${esc(pl.tag)}" /><input class="adm-input pl-nm" value="${esc(pl.name)}" /><input class="adm-input pl-pr" value="${esc(pl.price)}" /></div>
      <div class="adm-grid-2"><input class="adm-input pl-un" value="${esc(pl.unit)}" /><input class="adm-input pl-ds" value="${esc(pl.desc)}" /></div>
      <textarea class="adm-input pl-ft" rows="3">${esc((pl.features || []).join("\n"))}</textarea></div>
    `).join("");
  }
  function collectPricing() {
    const els = document.querySelectorAll("#admPricingList .adm-item"); if (!els.length) return;
    draft.pricing = Array.from(els).map((c, idx) => ({
      id:"pr"+idx, featured: c.querySelector(".pl-f").checked, tag: c.querySelector(".pl-tg").value.trim(),
      name: c.querySelector(".pl-nm").value.trim(), price: c.querySelector(".pl-pr").value.trim(),
      unit: c.querySelector(".pl-un").value.trim(), desc: c.querySelector(".pl-ds").value.trim(),
      features: c.querySelector(".pl-ft").value.split("\n").map((x) => x.trim()).filter(Boolean)
    }));
  }
  document.getElementById("addPlanBtn").addEventListener("click", () => { collectPricing(); draft.pricing.push({ id:"pr"+Date.now(), tag:"CUSTOM", name:"New Plan", price:"₹999", unit:"/ project", desc:"Details", featured:false, features:["Feature 1"] }); renderAdmPricing(); });
  document.getElementById("admPricingList").addEventListener("click", (e) => { const b = e.target.closest(".del-pl"); if (!b) return; collectPricing(); draft.pricing.splice(Number(b.dataset.i), 1); renderAdmPricing(); });

  function renderAdmReviews() {
    document.getElementById("admReviewsList").innerHTML = (draft.reviews || []).map((r, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>Review #${i+1}</strong><button type="button" class="mini-btn danger del-rv" data-i="${i}">Delete</button></div>
      <div class="adm-grid-2"><input class="adm-input rv-a" value="${esc(r.author)}" placeholder="Client Name" /><input class="adm-input rv-r" value="${esc(r.role)}" placeholder="Role" /></div>
      <textarea class="adm-input rv-t" rows="2">${esc(r.text)}</textarea></div>
    `).join("");
  }
  function collectReviews() {
    const els = document.querySelectorAll("#admReviewsList .adm-item"); if (!els.length) return;
    draft.reviews = Array.from(els).map((c, idx) => ({ id:"rv"+idx, stars:5, author: c.querySelector(".rv-a").value.trim(), role: c.querySelector(".rv-r").value.trim(), text: c.querySelector(".rv-t").value.trim() }));
  }
  document.getElementById("addReviewBtn").addEventListener("click", () => { collectReviews(); draft.reviews.push({ id:"rv"+Date.now(), stars:5, author:"Client", role:"Creator", text:"Awesome work!" }); renderAdmReviews(); });
  document.getElementById("admReviewsList").addEventListener("click", (e) => { const b = e.target.closest(".del-rv"); if (!b) return; collectReviews(); draft.reviews.splice(Number(b.dataset.i), 1); renderAdmReviews(); });

  function renderAdmFaqs() {
    document.getElementById("admFaqList").innerHTML = (draft.faqs || []).map((f, i) => `
      <div class="adm-item"><div class="adm-item-head"><strong>FAQ #${i+1}</strong><button type="button" class="mini-btn danger del-fq" data-i="${i}">Delete</button></div>
      <input class="adm-input fq-q" value="${esc(f.q)}" placeholder="Question" />
      <textarea class="adm-input fq-a" rows="2" placeholder="Answer">${esc(f.a)}</textarea></div>
    `).join("");
  }
  function collectFaqs() {
    const els = document.querySelectorAll("#admFaqList .adm-item"); if (!els.length) return;
    draft.faqs = Array.from(els).map((c, idx) => ({ id:"fq"+idx, q: c.querySelector(".fq-q").value.trim(), a: c.querySelector(".fq-a").value.trim() }));
  }
  document.getElementById("addFaqBtn").addEventListener("click", () => { collectFaqs(); draft.faqs.push({ id:"fq"+Date.now(), q:"New Question?", a:"Answer here..." }); renderAdmFaqs(); });
  document.getElementById("admFaqList").addEventListener("click", (e) => { const b = e.target.closest(".del-fq"); if (!b) return; collectFaqs(); draft.faqs.splice(Number(b.dataset.i), 1); renderAdmFaqs(); });

  // PUBLISH EVERYTHING LIVE
  document.getElementById("adminPublishBtn").addEventListener("click", async () => {
    collectStats(); collectSkills(); collectProjects(); collectEstBase(); collectEstAddons(); collectPricing(); collectReviews(); collectFaqs();

    draft.design = {
      ...draft.design,
      useCustomColors: document.getElementById("admUseCustomColors").checked,
      customAccent: document.getElementById("admColor1").value,
      customAccent2: document.getElementById("admColor2").value,
      fontStyle: document.getElementById("admFontStyle").value,
      radius: Number(document.getElementById("admRadius").value) || 20,
      bannerOn: document.getElementById("admBannerOn").checked,
      bannerText: document.getElementById("admBannerText").value.trim(),
      bannerUrl: document.getElementById("admBannerUrl").value.trim() || "#contact",
      particles: document.getElementById("admParticles").checked,
      cardTilt: document.getElementById("admTilt").checked,
      customCursor: document.getElementById("admCursor").checked
    };
    draft.sections = {
      cmdPalette: document.getElementById("togCmd").checked,
      terminal: document.getElementById("togTerminal").checked,
      marquee: document.getElementById("togMarquee").checked,
      skills: document.getElementById("togSkills").checked,
      projects: document.getElementById("togProjects").checked,
      estimator: document.getElementById("togEstimator").checked,
      pricing: document.getElementById("togPricing").checked,
      reviews: document.getElementById("togReviews").checked,
      faq: document.getElementById("togFaq").checked,
      floatingWa: document.getElementById("togWa").checked
    };
    draft.statusPreset = document.getElementById("admStatusPreset").value;
    draft.statusText = document.getElementById("admStatusText").value.trim();
    draft.pin = document.getElementById("admPin").value.trim() || "4545";

    draft.profile = {
      ...draft.profile,
      name: document.getElementById("admName").value.trim() || "TANMAY",
      fullName: document.getElementById("admFullName").value.trim() || "Tanmay Sahu",
      phone: document.getElementById("admPhone").value.trim(),
      email: document.getElementById("admEmail").value.trim(),
      location: document.getElementById("admLocation").value.trim(),
      headline: document.getElementById("admHeadline").value.trim(),
      highlight: document.getElementById("admHighlight").value.trim(),
      bio: document.getElementById("admBio").value.trim(),
      cta1Text: document.getElementById("admCta1").value.trim(),
      cta2Text: document.getElementById("admCta2").value.trim(),
      termIntro: document.getElementById("admTermIntro").value.trim(),
      contactLead: document.getElementById("admContactLead").value.trim(),
      youtube: document.getElementById("admYt").value.trim(),
      instagram: document.getElementById("admInsta").value.trim(),
      github: document.getElementById("admGithub").value.trim(),
      fiverr: document.getElementById("admFiverr").value.trim()
    };

    draft.marquee = document.getElementById("admMarquee").value.split(",").map((x) => x.trim()).filter(Boolean);
    draft.ai = {
      enabled: document.getElementById("admAiEnabled").checked,
      defaultVoice: document.getElementById("admAiDefaultVoice").checked,
      provider: document.getElementById("admAiProvider").value,
      model: document.getElementById("admAiModel").value || "auto",
      apiKey: document.getElementById("admAiKey").value.trim(),
      botName: document.getElementById("admAiBotName").value.trim() || "Tanmay AI",
      fabLabel: document.getElementById("admAiFabLabel").value.trim() || "Ask Tanmay AI",
      welcomeMsg: document.getElementById("admAiWelcome").value.trim() || DEFAULT_DATA.ai.welcomeMsg,
      customNotes: document.getElementById("admAiNotes").value.trim(),
      quickChips: document.getElementById("admAiChips").value.split("\n").map((ln) => {
        const [lb, qq] = ln.split("|"); return lb && qq ? { label: lb.trim(), q: qq.trim() } : null;
      }).filter(Boolean)
    };

    const typedCloud = document.getElementById("admFirebaseUrl").value.trim().replace(/\/+$/, "");
    if (typedCloud) localStorage.setItem(CLOUD_URL_KEY, typedCloud);

    state = deepClone(draft);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderSite();

    const cloud = DEFAULT_FIREBASE_URL.trim().replace(/\/+$/, "") || typedCloud;
    if (cloud) {
      try {
        showToast("Publishing live to cloud...");
        const res = await fetch(`${cloud}/tanmayPortfolio.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(state) });
        if (!res.ok) throw new Error("HTTP " + res.status);
        showToast("Published LIVE globally!");
      } catch (_) { showToast("Saved locally! Check Firebase Rules."); }
    } else { showToast("Saved locally!"); }
    closeAdmin();
  });

  // Backup Export / Import / Reset
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
    a.download = "tanmay-os-backup.json"; a.click();
  });
  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { draft = mergeWithDefaults(JSON.parse(r.result)); fillAdminUI(); showToast("Backup loaded! Click Save & Publish Live."); } catch (_) { showToast("Invalid JSON"); } };
    r.readAsText(f);
  });
  document.getElementById("resetDefaultBtn").addEventListener("click", () => {
    if (!confirm("Factory reset all settings?")) return;
    draft = deepClone(DEFAULT_DATA); fillAdminUI(); showToast("Defaults restored.");
  });

  // Boot & Print Terminal Intro
  loadSiteData().then(() => {
    appendTerm("", state.profile.termIntro || DEFAULT_DATA.profile.termIntro, true);
  });
});
/* SECRET_LOGO_FIX_V3 */
(function () {
  window.addEventListener("load", () => {
    const oldEl = document.getElementById("secretLogo");
    if (!oldEl || !oldEl.parentNode) return;
    const el = oldEl.cloneNode(true);
    oldEl.parentNode.replaceChild(el, oldEl);

    const openGate = () => {
      if (typeof window.tanmayOpenPin === "function") window.tanmayOpenPin();
      else document.dispatchEvent(new KeyboardEvent("keydown", { key: "e", ctrlKey: true, shiftKey: true, bubbles: true }));
    };

    let taps = 0, tapTimer, holdTimer;
    el.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      taps++;
      clearTimeout(tapTimer);
      if (taps >= 5) { taps = 0; openGate(); }
      else tapTimer = setTimeout(() => { taps = 0; }, 3000);
    });
    el.addEventListener("touchstart", () => {
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => { taps = 0; openGate(); }, 1500);
    }, { passive: true });
    ["touchend", "touchcancel", "touchmove"].forEach((ev) => {
      el.addEventListener(ev, () => clearTimeout(holdTimer), { passive: true });
    });
  });
})();
/* UNIFIED_MOBILE_NAV_V6 */
(function () {
  window.addEventListener("load", () => {
    const nav = document.getElementById("navLinks");
    const dockPill = document.querySelector(".dock-pill");
    const dockRight = document.querySelector(".dock-right");
    const oldToggle = document.getElementById("menuToggle");
    const oldBackdrop = document.getElementById("navBackdrop");
    if (!nav || !dockPill || !oldToggle || !oldBackdrop) return;

    // 1. Cleanly replace toggle & backdrop to eliminate any duplicate/conflicting listeners
    const menuToggle = oldToggle.cloneNode(true);
    oldToggle.parentNode.replaceChild(menuToggle, oldToggle);
    const backdrop = oldBackdrop.cloneNode(true);
    oldBackdrop.parentNode.replaceChild(backdrop, oldBackdrop);

    function placeNav() {
      if (window.innerWidth <= 680) {
        if (nav.parentNode !== document.body) document.body.appendChild(nav);
      } else {
        if (nav.parentNode !== dockPill) dockPill.insertBefore(nav, dockRight || null);
      }
    }
    placeNav();
    window.addEventListener("resize", placeNav);

    function unlockScroll() {
      if (!document.getElementById("adminOverlay")?.classList.contains("open")) {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
      }
    }

    function openMobNav() {
      placeNav();
      nav.classList.add("open");
      backdrop.classList.add("open");
      menuToggle.classList.add("active");
      document.body.style.overflow = "hidden";
      try {
        if (!(history.state && history.state.tanmayMobNav)) {
          history.pushState({ tanmayMobNav: true }, "");
        }
      } catch (_) {}
    }

    function closeMobNav(skipHistoryBack) {
      const wasOpen = nav.classList.contains("open");
      nav.classList.remove("open");
      backdrop.classList.remove("open");
      menuToggle.classList.remove("active");
      unlockScroll();
      if (wasOpen && history.state && history.state.tanmayMobNav) {
        try {
          if (skipHistoryBack) history.replaceState(null, "");
          else history.back();
        } catch (_) {}
      }
    }

    menuToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (nav.classList.contains("open")) closeMobNav(false);
      else openMobNav();
    });

    backdrop.addEventListener("click", () => closeMobNav(false));
    const closeBtn = document.getElementById("mobNavCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", () => closeMobNav(false));

    // Phone Back button cleanly closes menu without exiting website
    window.addEventListener("popstate", () => {
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
        backdrop.classList.remove("open");
        menuToggle.classList.remove("active");
        unlockScroll();
      }
    });

    // 2. Guaranteed Smooth Scroll for EVERY #section link (Menu + Hero + Banner)
    function scrollToSection(hash) {
      if (!hash || hash === "#" || hash.length < 2) return;
      const target = document.querySelector(hash);
      if (!target) return;
      unlockScroll();
      target.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      target.classList.add("visible");
      const topY = target.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, topY), behavior: "smooth" });
    }

    // Rebind all links inside mobile/desktop nav cleanly
    nav.querySelectorAll('a[href^="#"]').forEach((oldLink) => {
      const link = oldLink.cloneNode(true);
      oldLink.parentNode.replaceChild(link, oldLink);
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        e.preventDefault();
        e.stopPropagation();
        closeMobNav(true);
        setTimeout(() => scrollToSection(href), 70);
      });
    });

    // Quick buttons inside mobile menu footer
    const qCmd = document.getElementById("mobQuickCmd");
    if (qCmd) {
      qCmd.addEventListener("click", () => {
        closeMobNav(true);
        setTimeout(() => document.getElementById("cmdTriggerBtn")?.click(), 120);
      });
    }
    const qAi = document.getElementById("mobQuickAi");
    if (qAi) {
      qAi.addEventListener("click", () => {
        closeMobNav(true);
        const aiBtn = document.getElementById("aiLauncherBtn");
        setTimeout(() => {
          if (aiBtn && !aiBtn.classList.contains("section-hidden")) aiBtn.click();
          else scrollToSection("#contact");
        }, 120);
      });
    }

    // 3. Command Palette Enter-to-Run + Empty State
    const cmdInput = document.getElementById("cmdInput");
    const cmdList = document.getElementById("cmdList");
    if (cmdInput && cmdList) {
      cmdInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const first = cmdList.querySelector(".cmd-item");
          if (first) first.click();
        }
      });
      cmdInput.addEventListener("input", () => {
        if (!cmdList.querySelector(".cmd-item")) {
          cmdList.innerHTML = '<div class="cmd-empty">No matching command found</div>';
        }
      });
    }

    // 4. Live Preview for Custom Colors & Font Style inside God-Mode CMS
    const cUse = document.getElementById("admUseCustomColors");
    const c1El = document.getElementById("admColor1");
    const c2El = document.getElementById("admColor2");
    const fEl  = document.getElementById("admFontStyle");
    const previewDesignLive = () => {
      if (!cUse || !c1El || !c2El || !fEl) return;
      const root = document.documentElement;
      root.setAttribute("data-font", fEl.value || "tech");
      if (cUse.checked) {
        const hex = c1El.value || "#06b6d4";
        const h = hex.replace("#", "");
        const r = parseInt(h.slice(0,2),16)||0, g = parseInt(h.slice(2,4),16)||0, b = parseInt(h.slice(4,6),16)||0;
        const yiq = (r * 299 + g * 587 + b * 114) / 1000;
        root.style.setProperty("--accent", hex);
        root.style.setProperty("--accent-2", c2El.value || "#3b82f6");
        root.style.setProperty("--accent-rgb", `${r}, ${g}, ${b}`);
        root.style.setProperty("--accent-ink", yiq >= 145 ? "#09090b" : "#ffffff");
      } else {
        root.style.removeProperty("--accent");
        root.style.removeProperty("--accent-2");
        root.style.removeProperty("--accent-rgb");
        root.style.removeProperty("--accent-ink");
      }
    };
    [cUse, c1El, c2El, fEl].forEach((el) => {
      if (el) { el.addEventListener("input", previewDesignLive); el.addEventListener("change", previewDesignLive); }
    });
  });
})();
/* VISUAL_OVERDRIVE_V7 */
(function () {
  function bootVisualOverdrive() {
    // 1. Top Scroll Progress Laser
    if (!document.getElementById("scrollLaser")) {
      const laser = document.createElement("div");
      laser.id = "scrollLaser";
      laser.className = "scroll-laser";
      document.body.prepend(laser);
      window.addEventListener("scroll", () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        laser.style.width = Math.min(100, (window.scrollY / max) * 100) + "%";
      }, { passive: true });
    }

    // 2. Multi-Layer Living FX Stage (Aurora + 3D Cyber Grid + Meteors)
    if (!document.getElementById("fxStage")) {
      const stage = document.createElement("div");
      stage.id = "fxStage";
      stage.className = "fx-stage";
      stage.setAttribute("aria-hidden", "true");
      stage.innerHTML =
        '<div class="fx-aurora a1"></div>' +
        '<div class="fx-aurora a2"></div>' +
        '<div class="fx-aurora a3"></div>' +
        '<div class="fx-cyber-grid"></div>' +
        '<div class="fx-meteor m1"></div>' +
        '<div class="fx-meteor m2"></div>' +
        '<div class="fx-meteor m3"></div>' +
        '<div class="fx-meteor m4"></div>';
      document.body.prepend(stage);
    }

    // 3. Hero Live Typewriter Role Row
    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle && !document.getElementById("heroTypeRow")) {
      const row = document.createElement("div");
      row.id = "heroTypeRow";
      row.className = "hero-type-row";
      row.innerHTML = '<span class="ht-prefix">&gt;_</span><span class="ht-text" id="heroTypeText"></span><span class="ht-cursor">|</span>';
      heroTitle.parentNode.insertBefore(row, heroTitle);

      const roles = [
        "Full-Stack Web & Firebase Architect",
        "Hidden Phone-Editable Live CMS",
        "Voice AI Assistants & Automation",
        "High-Retention Video Editing"
      ];
      const target = document.getElementById("heroTypeText");
      let rIdx = 0, cIdx = 0, deleting = false;

      function tickType() {
        const word = roles[rIdx];
        if (!deleting) {
          cIdx++;
          target.textContent = word.slice(0, cIdx);
          if (cIdx >= word.length) {
            deleting = true;
            setTimeout(tickType, 1650);
            return;
          }
          setTimeout(tickType, 52);
        } else {
          cIdx--;
          target.textContent = word.slice(0, cIdx);
          if (cIdx <= 0) {
            deleting = false;
            rIdx = (rIdx + 1) % roles.length;
            setTimeout(tickType, 260);
            return;
          }
          setTimeout(tickType, 28);
        }
      }
      tickType();
    }

    // 4. Terminal Telemetry HUD + Holographic Scanline
    const termBar = document.querySelector(".term-bar");
    if (termBar && !document.getElementById("termTelemetry")) {
      const tel = document.createElement("div");
      tel.id = "termTelemetry";
      tel.className = "term-telemetry";
      tel.innerHTML =
        '<div class="tt-left">' +
          '<div class="tt-eq"><span></span><span></span><span></span><span></span></div>' +
          '<span>ENGINE: ACTIVE &bull; FIREBASE SYNC</span>' +
        '</div>' +
        '<div class="tt-right" id="ttFps">60 FPS</div>';
      termBar.insertAdjacentElement("afterend", tel);

      const fpsEl = document.getElementById("ttFps");
      setInterval(() => {
        if (fpsEl) fpsEl.textContent = (58 + Math.floor(Math.random() * 3)) + " FPS";
      }, 1400);
    }

    const termScreen = document.getElementById("termOutput");
    if (termScreen && !termScreen.querySelector(".term-scanline")) {
      const scan = document.createElement("div");
      scan.className = "term-scanline";
      termScreen.appendChild(scan);
    }

    // 5. Desktop Hero Scroll Cue
    const heroLeft = document.querySelector(".hero-left");
    if (heroLeft && !document.getElementById("heroScrollCue")) {
      const cue = document.createElement("a");
      cue.id = "heroScrollCue";
      cue.href = "#skills";
      cue.className = "hero-scroll-cue";
      cue.innerHTML = '<span>&darr;</span> SCROLL TO EXPLORE ARCHITECTURE';
      heroLeft.appendChild(cue);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootVisualOverdrive);
  } else {
    bootVisualOverdrive();
  }
})();