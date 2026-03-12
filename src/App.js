import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

import photoImane from "./assets/photo.png"; // ← mettez votre photo ici
const PHOTO = photoImane;

const DATA = {
  name: "Imane Lhamyani",
  title: "Data Science & Intelligence Artificielle",
  email: "imanelhamyani123@gmail.com",
  phone: "+212 770380225",
  location: "Rabat, Maroc",
  linkedin: "https://www.linkedin.com/in/Imane-Lhamyani",
  github: "https://github.com/Imane-Lhamyani",
  cv: "https://drive.google.com/file/d/1DsnmtYIOhR6sHYa_VKv5XkIx7L5kd_o_/view?usp=sharing",
  about: "Ingénieure en formation spécialisée en Data Science et Intelligence Artificielle à l'EMSI Rabat. Passionnée par la transformation des données brutes en insights à forte valeur ajoutée, je maîtrise l'ensemble du cycle ML : de l'ingestion et l'exploration des données jusqu'au déploiement de modèles end-to-end. Mon stage chez SOFRECOM Maroc m'a permis de concevoir une boîte à outils de monitoring cloud complète, renforçant mon expertise en infrastructure data et en visualisation temps réel.",
  stats: [
    { num: "5+", label: "Projets Data Science" },
    { num: "0.97", label: "ROC-AUC Meilleur modèle" },
    { num: "3", label: "Certifications" },
    { num: "2026", label: "Diplôme Ingénieure" },
  ],
  skills: [
    { name: "Python", level: 95 }, { name: "Machine Learning", level: 85 },
    { name: "XGBoost", level: 82 }, { name: "Pandas / NumPy", level: 88 },
    { name: "FastAPI", level: 72 }, { name: "Plotly Dash", level: 72 },
    { name: "SQL / NoSQL", level: 80 }, { name: "InfluxDB", level: 75 },
    { name: "Grafana", level: 72 }, { name: "Docker / Linux", level: 68 },
    { name: "Power BI", level: 70 }, { name: "C# / Java", level: 75 },
  ],
  projects: [
    { id: 0, num: "00", title: "Monitoring Infrastructure Cloud", subtitle: "Stage SOFRECOM Maroc — Boîte à outils de monitoring end-to-end", tags: ["InfluxDB", "Grafana", "Python", "Cloud", "Docker"], metric: "Prod", metricLabel: "Déployé", description: "Conception et développement d'une boîte à outils complète de monitoring d'infrastructure cloud lors de mon stage chez SOFRECOM Maroc. Mise en place d'un pipeline d'ingestion de métriques système vers InfluxDB (time series), développement de dashboards de visualisation temps réel sous Grafana. Alerting automatisé, suivi des performances réseau, CPU, mémoire et stockage en environnement Linux/Docker.", isFeatured: true },
    { id: 1, num: "01", title: "Détection de Fraude Bancaire", subtitle: "Système de détection temps réel end-to-end", tags: ["XGBoost", "FastAPI", "Plotly Dash", "InfluxDB"], metric: "0.97", metricLabel: "ROC-AUC", description: "Pipeline ML complet sur 284 807 transactions bancaires. Modèle XGBoost avec ROC-AUC 0.97 sur dataset fortement déséquilibré (0.17% fraudes). Déploiement via API REST FastAPI + dashboard analytique en temps réel." },
    { id: 2, num: "02", title: "Popularité Produits Amazon", subtitle: "Analyse prédictive & classification supervisée", tags: ["Python", "Scikit-learn", "Pandas", "Seaborn"], metric: "F1", metricLabel: "Métrique clé", description: "Pipeline Data Science complet : ingestion, nettoyage, transformation et modélisation prédictive. Classification supervisée pour prédire les produits High/Base Rated avec évaluation complète." },
    { id: 3, num: "03", title: "Bulles Épistémiques", subtitle: "Modélisation des dynamiques informationnelles", tags: ["Python", "Simulation", "Data Viz", "Analyse"], metric: "Sim", metricLabel: "Approche", description: "Simulation d'un flux d'actualités pour analyser la diversité informationnelle. Étude de l'impact des quotas de diversité sur la formation des chambres d'écho dans les réseaux sociaux." },
    { id: 4, num: "04", title: "Prédiction du Diabète", subtitle: "Classification médicale par SVM", tags: ["Python", "SVM", "Scikit-learn", "Métriques ML"], metric: "SVM", metricLabel: "Algorithme", description: "Prétraitement, normalisation et entraînement d'un modèle Support Vector Machine. Évaluation rigoureuse via métriques de classification standard." },
  ],
  certifications: [
    { name: "Python pour la Science des Données, IA & Développement", org: "IBM", platform: "Coursera", date: "Avr 2025" },
    { name: "L'Atelier Unix", org: "Johns Hopkins University", platform: "Coursera", date: "Déc 2024" },
    { name: "La Recherche Documentaire", org: "École Polytechnique", platform: "Coursera", date: "Avr 2025" },
  ],
  timeline: [
    { year: "2021", title: "Baccalauréat Sciences Physiques", sub: "Mention Bien" },
    { year: "2022", title: "EMSI Rabat", sub: "Cycle Ingénieur — IA & Data Science" },
    { year: "2024", title: "Stage SOFRECOM Maroc", sub: "Cloud & Monitoring · InfluxDB · Grafana" },
    { year: "2026", title: "Diplôme Ingénieure", sub: "Génie Informatique, IA & Data Science" },
  ],

};

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(32px)", transition: `all 0.9s cubic-bezier(.16,1,.3,1) ${delay}ms` }}>
      {children}
    </div>
  );
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("accueil");
  const [scrollY, setScrollY] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [skillsRef, skillsInView] = useInView(0.1);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const [formData, setFormData] = useState({ from_name: "", from_email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    if (!formData.from_name || !formData.from_email || !formData.message) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    setSending(true);
    setError("");
    try {
      await emailjs.send(
        "service_kjajm2d",
        "template_acky9ti",
        { from_name: formData.from_name, from_email: formData.from_email, message: formData.message },
        "LlvxFWWcKh4ADzi3B"
      );
      setSent(true);
      setFormData({ from_name: "", from_email: "", message: "" });
    } catch (e) {
      setError("Erreur d'envoi. Veuillez réessayer.");
    }
    setSending(false);
  };

  const T = {
    bg:         dark ? "#0d1117" : "#fafaf8",
    bg2:        dark ? "#111827" : "#f5f0eb",
    surface:    dark ? "#161f2e" : "#ffffff",
    text:       dark ? "#f1f5f9" : "#1a1a2e",
    textMuted:  dark ? "#94a3b8" : "#6b7280",
    textLight:  dark ? "#475569" : "#9ca3af",
    accent:     dark ? "#93c5fd" : "#1a364d",
    accentDeep: dark ? "#3b82f6" : "#1a364d",
    accentBg:   dark ? "rgba(147,197,253,0.08)" : "rgba(26,54,77,0.06)",
    border:     dark ? "#1e293b" : "#e8e4de",
    border2:    dark ? "#1e293b" : "#d1cec9",
    gold:       "#8b7355",
    navBg:      dark ? "rgba(13,17,23,0.95)" : "rgba(250,250,248,0.95)",
    tag:        dark ? "#1e293b" : "#f0ece6",
    tagText:    dark ? "#94a3b8" : "#6b5b4e",
    heroBg:     dark ? "linear-gradient(160deg,#0d1117 60%,#0f1923 100%)" : "linear-gradient(160deg,#fafaf8 60%,#f0ece6 100%)",
    contactBg:  dark ? "#060c18" : "#1a364d",
    footerBg:   dark ? "#030508" : "#111d27",
    barBg:      dark ? "#1e293b" : "#e8e4de",
    bigText:    dark ? "rgba(147,197,253,0.04)" : "rgba(26,54,77,0.04)",
    tlCard:     dark ? "#161f2e" : "#ffffff",
    tlShadow:   dark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 24px rgba(26,54,77,0.06)",
    cursorColor:dark ? "#93c5fd" : "#1a364d",
    featuredBg: dark ? "rgba(59,130,246,0.07)" : "rgba(26,54,77,0.04)",
    featuredBorder: dark ? "#3b82f6" : "#1a364d",
  };

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(sy);
      setScrollPct((sy / docH) * 100);
      setShowTop(sy > 400);
      ["accueil","apropos","projets","parcours","competences","certifications","contact"].forEach(id => {
        const el = document.getElementById(id);
        if (el) { const r = el.getBoundingClientRect(); if (r.top <= 120 && r.bottom >= 120) setActive(id); }
      });
    };
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll);
    if (!isMobile) window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMove); };
  }, [isMobile]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navItems = [
    { id: "accueil", label: "Accueil" },
    { id: "apropos", label: "À propos" },
    { id: "projets", label: "Projets" },
    { id: "parcours", label: "Parcours" },
    { id: "competences", label: "Compétences" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  const px = isMobile ? "20px" : "48px";
  const sectionPy = isMobile ? "80px 0" : "120px 0";

  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.text, transition: "background 0.5s, color 0.5s", cursor: isMobile ? "auto" : "none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #1a364d; border-radius: 2px; }
        html { scroll-behavior: smooth; }

        .cursor-dot { position:fixed; width:8px; height:8px; border-radius:50%; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); }
        .cursor-ring { position:fixed; width:36px; height:36px; border:1.5px solid; border-radius:50%; pointer-events:none; z-index:9998; transform:translate(-50%,-50%); transition:left 0.12s ease,top 0.12s ease; }

        .nav-btn { background:none; border:none; cursor:pointer; font-family:'Outfit',sans-serif; font-size:11px; font-weight:500; letter-spacing:0.8px; padding:7px 14px; border-radius:30px; transition:all 0.3s; text-transform:uppercase; }

        .project-row { display:flex; align-items:flex-start; padding:24px 0; border-bottom:1px solid; cursor:pointer; transition:all 0.4s cubic-bezier(.16,1,.3,1); gap:16px; flex-wrap:wrap; }
        @media(min-width:768px){
          .project-row { align-items:center; gap:28px; flex-wrap:nowrap; padding:30px 0; }
          .project-row:hover { padding-left:20px; }
          .proj-arrow { opacity:0; transform:translateX(-10px); }
          .project-row:hover .proj-arrow { opacity:1; transform:translateX(0); }
        }
        .proj-arrow { transition:all 0.3s; font-size:18px; }

        .skill-bar-bg { height:1.5px; border-radius:1px; overflow:hidden; margin-top:6px; }
        .skill-bar-fill { height:100%; border-radius:1px; transition:width 1.4s cubic-bezier(.16,1,.3,1); }

        .cert-item { padding:20px 0; border-bottom:1px solid; display:flex; align-items:flex-start; gap:16px; transition:all 0.3s; flex-wrap:wrap; }
        @media(min-width:768px){ .cert-item { align-items:center; flex-wrap:nowrap; padding:24px 0; gap:24px; } .cert-item:hover { padding-left:14px; } }

        .contact-input { width:100%; padding:16px 0; background:transparent; border:none; border-bottom:1.5px solid rgba(250,250,248,0.2); font-size:15px; font-family:'Outfit',sans-serif; color:#fafaf8; outline:none; transition:border-color 0.3s; }
        .contact-input:focus { border-bottom-color:rgba(250,250,248,0.7) !important; }
        .contact-input::placeholder { color:rgba(250,250,248,0.3); font-weight:300; }

        .btn-cv { background:#1a364d; color:#fafaf8; padding:9px 18px; border-radius:40px; font-size:11px; font-weight:600; font-family:'Outfit',sans-serif; letter-spacing:1.5px; text-transform:uppercase; border:none; cursor:pointer; transition:all 0.35s; text-decoration:none; display:inline-block; white-space:nowrap; }
        .btn-dl { padding:14px 28px; border-radius:40px; font-size:12px; font-weight:600; font-family:'Outfit',sans-serif; letter-spacing:1px; text-transform:uppercase; border:none; cursor:pointer; transition:all 0.35s; text-decoration:none; display:inline-block; }
        .btn-dl:hover { transform:translateY(-2px); }
        .btn-ol { padding:13px 28px; border-radius:40px; font-size:12px; font-weight:600; font-family:'Outfit',sans-serif; letter-spacing:1px; text-transform:uppercase; border:1.5px solid; cursor:pointer; transition:all 0.35s; display:inline-block; background:transparent; }
        .btn-ol:hover { transform:translateY(-2px); }

        .toggle { background:none; border:1.5px solid; border-radius:30px; padding:6px 12px; cursor:pointer; transition:all 0.3s; display:flex; align-items:center; gap:5px; font-family:'Outfit',sans-serif; font-size:11px; font-weight:500; white-space:nowrap; }

        .hamburger { background:none; border:none; cursor:pointer; display:flex; flex-direction:column; gap:5px; padding:6px; }
        .hamburger span { display:block; width:22px; height:1.5px; border-radius:2px; transition:all 0.3s; }

        .mobile-menu { position:fixed; top:0; left:0; right:0; bottom:0; z-index:450; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; }

        .back-top { position:fixed; bottom:24px; right:24px; z-index:400; width:40px; height:40px; border-radius:50%; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:16px; transition:all 0.35s; }

        .value-card { border:1px solid; border-radius:16px; padding:28px 24px; transition:all 0.35s; }
        .value-card:hover { transform:translateY(-4px); }

        .photo-container { position:relative; }
        .photo-img { width:100%; height:100%; object-fit:cover; object-position:top; display:block; }
        .photo-deco { position:absolute; border:1.5px solid; border-radius:inherit; pointer-events:none; }

        @keyframes fadeUp { from{opacity:0;transform:translateY(60px)} to{opacity:1;transform:translateY(0)} }
        .h1{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.1s both}
        .h2{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.25s both}
        .h3{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.4s both}
        .h4{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.55s both}

        @keyframes grain{0%,100%{transform:translate(0,0)}10%{transform:translate(-2%,-3%)}30%{transform:translate(3%,-1%)}50%{transform:translate(-1%,2%)}70%{transform:translate(2%,3%)}90%{transform:translate(-3%,1%)}}
        .grain::after{content:'';position:fixed;inset:-50%;width:200%;height:200%;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");pointer-events:none;opacity:0.3;animation:grain 8s steps(10) infinite;z-index:1000}

        .featured-badge { display:inline-flex; align-items:center; gap:6px; padding:4px 12px; border-radius:20px; font-size:10px; font-weight:700; font-family:'Outfit',sans-serif; letter-spacing:1.5px; text-transform:uppercase; }
      `}</style>

      {!isMobile && <>
        <div className="cursor-dot" style={{ left: cursor.x, top: cursor.y, background: T.cursorColor }} />
        <div className="cursor-ring" style={{ left: cursor.x, top: cursor.y, borderColor: `${T.cursorColor}44` }} />
      </>}

      <div className="grain" />

      <div style={{ position: "fixed", top: 0, left: 0, height: 2, width: `${scrollPct}%`, background: `linear-gradient(90deg,${T.accentDeep},#3b82f6)`, zIndex: 999, transition: "width 0.1s" }} />

      {showTop && (
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: T.accentDeep, color: "#fafaf8", boxShadow: `0 4px 20px ${T.accentDeep}55` }}>↑</button>
      )}

      {menuOpen && (
        <div className="mobile-menu" style={{ background: T.navBg, backdropFilter: "blur(20px)" }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => scrollTo(n.id)}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 300, color: active === n.id ? T.accent : T.textMuted, fontStyle: active === n.id ? "italic" : "normal", transition: "all 0.3s", padding: "6px 0" }}>
              {n.label}
            </button>
          ))}
          <div style={{ display: "flex", gap: 12, marginTop: 24, alignItems: "center" }}>
            <button className="toggle" onClick={() => setDark(!dark)} style={{ borderColor: T.border, color: T.textMuted }}>
              {dark ? "☀️" : "🌙"} {dark ? "Clair" : "Sombre"}
            </button>
            <a href={DATA.cv} target="_blank" rel="noreferrer" className="btn-cv" style={{ background: T.accentDeep }}>CV →</a>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 500, background: scrollY > 60 ? T.navBg : "transparent", backdropFilter: scrollY > 60 ? "blur(20px)" : "none", borderBottom: scrollY > 60 ? `1px solid ${T.border}` : "none", transition: "all 0.4s", padding: isMobile ? "14px 0" : "16px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 500, fontSize: isMobile ? 17 : 20, color: T.accent, fontStyle: "italic" }}>
            Imane Lhamyani
          </span>
          {!isMobile && (
            <div style={{ display: "flex", gap: 2 }}>
              {navItems.map(n => (
                <button key={n.id} className="nav-btn" onClick={() => scrollTo(n.id)}
                  style={{ color: active === n.id ? T.accent : T.textMuted, background: active === n.id ? T.accentBg : "transparent" }}>
                  {n.label}
                </button>
              ))}
            </div>
          )}
          {!isMobile && (
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button className="toggle" onClick={() => setDark(!dark)} style={{ borderColor: T.border, color: T.textMuted }}>
                {dark ? "☀️" : "🌙"} <span>{dark ? "Clair" : "Sombre"}</span>
              </button>
              <a href={DATA.cv} target="_blank" rel="noreferrer" className="btn-cv" style={{ background: T.accentDeep }}>CV →</a>
            </div>
          )}
          {isMobile && (
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              <span style={{ background: T.text, transform: menuOpen ? "rotate(45deg) translateY(6.5px)" : "none" }} />
              <span style={{ background: T.text, opacity: menuOpen ? 0 : 1 }} />
              <span style={{ background: T.text, transform: menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none" }} />
            </button>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="accueil" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: isMobile ? 90 : 80, position: "relative", overflow: "hidden", background: T.heroBg, transition: "background 0.5s" }}>
        {!isMobile && <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "38%", borderLeft: `1px solid ${T.border}`, opacity: 0.5 }} />}
        <div style={{ position: "absolute", right: isMobile ? 10 : 48, bottom: isMobile ? 10 : 48, fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 80 : 160, fontWeight: 300, color: T.bigText, lineHeight: 1, userSelect: "none", fontStyle: "italic" }}>Data</div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}`, width: "100%", display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? 48 : 80 }}>
          <div style={{ flex: 1 }}>
            <div className="h1" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <div style={{ width: 24, height: 1, background: T.gold }} />
              <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase", color: T.gold }}>Portfolio · Data Science · IA</span>
            </div>
            <h1 className="h2" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 52 : 80, fontWeight: 300, color: T.text, lineHeight: 0.95, marginBottom: 24 }}>
              Imane<br /><span style={{ fontStyle: "italic", color: T.accent }}>Lhamyani</span>
            </h1>
            <p className="h3" style={{ fontFamily: "'Outfit',sans-serif", fontSize: isMobile ? 14 : 15, color: T.textMuted, lineHeight: 1.8, maxWidth: 480, marginBottom: 36, fontWeight: 300 }}>
              Ingénieure en formation · Data Science & IA · EMSI Rabat
            </p>
            <div className="h4" style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <a href={DATA.cv} target="_blank" rel="noreferrer" className="btn-dl" style={{ background: T.accentDeep, color: "#fafaf8" }}>Télécharger CV</a>
              <button className="btn-ol" onClick={() => scrollTo("projets")} style={{ color: T.accent, borderColor: T.accent }}>Voir les projets</button>
            </div>
          </div>

          <div style={{ width: isMobile ? "100%" : 260, flexShrink: 0, display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr", gap: 0 }}>
            {DATA.stats.map((s, i) => (
              <div key={i} className="h2" style={{ padding: isMobile ? "16px 12px" : "22px 0", borderBottom: `1px solid ${T.border}`, borderRight: isMobile && i % 2 === 0 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 34 : 44, fontWeight: 300, color: T.accent, lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: T.textLight, marginTop: 4, fontWeight: 400, letterSpacing: 0.3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── À PROPOS ── */}
      <section id="apropos" style={{ padding: sectionPy, background: T.bg2 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}` }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: isMobile ? 40 : 64, paddingBottom: 24, borderBottom: `1px solid ${T.border}` }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 36 : 52, fontWeight: 300, color: T.text }}>À Propos</h2>
              <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: T.textLight, letterSpacing: 2, textTransform: "uppercase" }}>de moi</span>
            </div>
          </Reveal>

          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 40 : 80, alignItems: "flex-start" }}>
            {/* Photo */}
            <Reveal delay={0}>
              <div className="photo-container" style={{ width: isMobile ? 200 : 280, height: isMobile ? 240 : 340, borderRadius: 20, overflow: "hidden", flexShrink: 0, position: "relative", boxShadow: `0 24px 60px rgba(26,54,77,0.15)` }}>
                <img src={PHOTO} alt="Imane Lhamyani" className="photo-img" style={{ borderRadius: 20 }} />
                <div className="photo-deco" style={{ inset: -10, border: `1.5px solid ${T.accent}22`, borderRadius: 28 }} />
              </div>
            </Reveal>

            {/* Text content */}
            <div style={{ flex: 1 }}>
              <Reveal delay={100}>
                <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: isMobile ? 15 : 16, color: T.textMuted, lineHeight: 1.9, fontWeight: 300, marginBottom: 36 }}>
                  {DATA.about}
                </p>
              </Reveal>

              <Reveal delay={160}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 40 }}>
                  {[
                    { label: "Localisation", value: DATA.location },
                    { label: "Email", value: DATA.email },
                    { label: "Disponibilité", value: "Stage / Alternance 2025–2026" },
                    { label: "Langues", value: "Français · Arabe · Anglais" },
                  ].map(item => (
                    <div key={item.label} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 18px" }}>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: T.gold, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: T.text, fontWeight: 400 }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <a href="https://www.linkedin.com/in/Imane-Lhamyani" target="_blank" rel="noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 22px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 14, textDecoration: "none", transition: "all 0.3s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = T.accent}
                    onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={T.accent}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <div>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: T.gold, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 2 }}>LinkedIn</div>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: T.text, fontWeight: 400 }}>Imane Lhamyani</div>
                    </div>
                  </a>
                  <a href="https://github.com/IMANELHAMYANI" target="_blank" rel="noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 22px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: 14, textDecoration: "none", transition: "all 0.3s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = T.accent}
                    onMouseLeave={e => e.currentTarget.style.borderColor = T.border}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill={T.accent}><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                    <div>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: T.gold, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 2 }}>GitHub</div>
                      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: T.text, fontWeight: 400 }}>IMANELHAMYANI</div>
                    </div>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projets" style={{ padding: sectionPy, background: T.bg }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}` }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: isMobile ? 40 : 64, paddingBottom: 24, borderBottom: `1px solid ${T.border}` }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 36 : 52, fontWeight: 300, color: T.text }}>Projets Réalisés</h2>
              <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: T.textLight, letterSpacing: 2, textTransform: "uppercase" }}>({DATA.projects.length})</span>
            </div>
          </Reveal>
          {DATA.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              {/* Featured badge for stage project */}
              {p.isFeatured && (
                <div style={{ marginBottom: 8 }}>
                  <span className="featured-badge" style={{ background: `${T.featuredBorder}15`, color: T.featuredBorder, border: `1px solid ${T.featuredBorder}33` }}>
                    ✦ Projet de Stage
                  </span>
                </div>
              )}
              <div
                className="project-row"
                style={{
                  borderBottomColor: hoveredProject === p.id ? T.accent : T.border,
                  background: hoveredProject === p.id && p.isFeatured ? T.featuredBg : "transparent",
                  borderRadius: hoveredProject === p.id && p.isFeatured ? 12 : 0,
                  paddingLeft: hoveredProject === p.id && p.isFeatured ? (isMobile ? 12 : 20) : 0,
                }}
                onMouseEnter={() => !isMobile && setHoveredProject(p.id)}
                onMouseLeave={() => !isMobile && setHoveredProject(null)}
                onClick={() => isMobile && setHoveredProject(hoveredProject === p.id ? null : p.id)}
              >
                <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: hoveredProject === p.id ? T.accent : T.textLight, minWidth: 28, fontStyle: "italic" }}>{p.num}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 22 : 28, fontWeight: 400, color: hoveredProject === p.id ? T.accent : T.text, marginBottom: 4, transition: "color 0.3s" }}>{p.title}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.textLight }}>{p.subtitle}</div>
                  {isMobile && (
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
                      {p.tags.map(t => (
                        <span key={t} style={{ background: T.tag, color: T.tagText, padding: "3px 10px", borderRadius: 20, fontSize: 10, fontFamily: "'Outfit',sans-serif", fontWeight: 600 }}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
                {!isMobile && (
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", maxWidth: 320, justifyContent: "flex-end" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ background: T.tag, color: T.tagText, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontFamily: "'Outfit',sans-serif", fontWeight: 600 }}>{t}</span>
                    ))}
                  </div>
                )}
                <div style={{ textAlign: "right", minWidth: 60, flexShrink: 0 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 22 : 28, fontWeight: 300, color: T.accent }}>{p.metric}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 9, color: T.textLight, letterSpacing: 1, textTransform: "uppercase" }}>{p.metricLabel}</div>
                </div>
                {!isMobile && <div className="proj-arrow" style={{ color: T.accent }}>→</div>}
              </div>
              {hoveredProject === p.id && (
                <div style={{ padding: "16px 20px 20px", background: T.accentBg, borderRadius: 10, marginBottom: 4 }}>
                  <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: T.textMuted, lineHeight: 1.75, fontWeight: 300 }}>{p.description}</p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section id="parcours" style={{ padding: sectionPy, background: T.bg2 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}` }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 36 : 52, fontWeight: 300, color: T.text, marginBottom: isMobile ? 40 : 64 }}>Parcours</h2>
          </Reveal>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: isMobile ? 16 : "50%", top: 0, bottom: 0, width: 1, background: T.border2, transform: isMobile ? "none" : "translateX(-50%)" }} />
            {DATA.timeline.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <div style={{ display: "flex", justifyContent: isMobile ? "flex-start" : (i % 2 === 0 ? "flex-start" : "flex-end"), marginBottom: 32, position: "relative", paddingLeft: isMobile ? 44 : 0 }}>
                  <div style={{ width: isMobile ? "100%" : "44%", background: T.tlCard, border: `1px solid ${T.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: T.tlShadow }}>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: T.gold, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>{t.year}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 18 : 22, color: T.text, marginBottom: 4 }}>{t.title}</div>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.textLight, fontWeight: 300 }}>{t.sub}</div>
                  </div>
                  <div style={{ position: "absolute", left: isMobile ? 12 : "50%", top: 22, transform: isMobile ? "none" : "translateX(-50%)", width: 9, height: 9, borderRadius: "50%", background: T.accentDeep, border: `2px solid ${T.bg2}`, boxShadow: `0 0 0 2px ${T.accentDeep}` }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="competences" style={{ padding: sectionPy, background: T.bg }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}` }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 36 : 52, fontWeight: 300, color: T.text, marginBottom: isMobile ? 40 : 64 }}>Compétences Techniques</h2>
          </Reveal>
          <div ref={skillsRef} style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "22px 0" : "28px 80px" }}>
            {DATA.skills.map((s, i) => (
              <div key={s.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 500, color: T.text, letterSpacing: 0.3 }}>{s.name}</span>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 16, color: T.accent }}>{s.level}%</span>
                </div>
                <div className="skill-bar-bg" style={{ background: T.barBg }}>
                  <div className="skill-bar-fill" style={{ width: skillsInView ? `${s.level}%` : "0%", background: T.accentDeep, transitionDelay: `${i * 60}ms` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" style={{ padding: sectionPy, background: T.bg2 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: `0 ${px}` }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 36 : 52, fontWeight: 300, color: T.text, marginBottom: isMobile ? 40 : 64 }}>Certifications</h2>
          </Reveal>
          {DATA.certifications.map((c, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="cert-item" style={{ borderBottomColor: T.border }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: T.textLight, minWidth: 32, fontStyle: "italic", flexShrink: 0 }}>0{i + 1}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 17 : 22, color: T.text, marginBottom: 4 }}>{c.name}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.gold, fontWeight: 500, letterSpacing: 0.5 }}>{c.org} · {c.platform}</div>
                </div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: T.textLight, letterSpacing: 1, flexShrink: 0 }}>{c.date}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: sectionPy, background: T.contactBg }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: `0 ${px}` }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isMobile ? 40 : 52, fontWeight: 300, color: "#fafaf8", marginBottom: 16 }}>
              Travaillons<br /><span style={{ fontStyle: "italic" }}>ensemble</span>
            </h2>
            <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: "rgba(250,250,248,0.45)", marginBottom: 48, fontWeight: 300, lineHeight: 1.7 }}>
              Disponible pour des opportunités de stage, alternance ou collaboration en Data Science & IA.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 36 }}>
              <input className="contact-input" placeholder="Votre nom" value={formData.from_name} onChange={e => setFormData({...formData, from_name: e.target.value})} />
              <input className="contact-input" placeholder="Votre email" type="email" value={formData.from_email} onChange={e => setFormData({...formData, from_email: e.target.value})} />
              <textarea className="contact-input" placeholder="Votre message..." rows={4} style={{ resize: "none" }} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
            </div>
            {error && <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "#f87171", marginBottom: 16 }}>{error}</p>}
            {sent && <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "#4ade80", marginBottom: 16 }}>✓ Message envoyé avec succès !</p>}
            <button onClick={handleSend} disabled={sending} className="btn-dl"
              style={{ background: sending ? "rgba(250,250,248,0.5)" : "#fafaf8", color: "#1a364d", width: "100%", padding: 16, fontSize: 12, letterSpacing: 2, textAlign: "center", display: "block", borderRadius: 40, border: "none", cursor: sending ? "not-allowed" : "pointer" }}>
              {sending ? "ENVOI EN COURS..." : "ENVOYER →"}
            </button>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: isMobile ? "flex-start" : "space-between", gap: isMobile ? 20 : 24, marginTop: 56, paddingTop: 36, borderTop: "1px solid rgba(250,250,248,0.1)" }}>
              {[
                { label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
                { label: "LinkedIn", value: "linkedin.com/in/Imane-Lhamyani", href: DATA.linkedin },
                { label: "GitHub", value: "github.com/Imane-Lhamyani", href: DATA.github },
              ].map(l => (
                <div key={l.label}>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: "rgba(250,250,248,0.3)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>{l.label}</div>
                  <a href={l.href} target="_blank" rel="noreferrer"
                    style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "rgba(250,250,248,0.65)", textDecoration: "none", fontWeight: 300 }}>
                    {l.value}
                  </a>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: T.footerBg, padding: `20px ${px}`, display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", gap: 8 }}>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 15, color: "rgba(250,250,248,0.25)", fontStyle: "italic" }}>Imane Lhamyani</span>
        <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: "rgba(250,250,248,0.15)", letterSpacing: 1, textTransform: "uppercase" }}>© 2025 · Data Science & IA · Rabat</span>
      </footer>
    </div>
  );
}
