import { useState, useEffect, useRef } from "react";

const DATA = {
  name: "Imane Lhamyani",
  title: "Data Science & Intelligence Artificielle",
  email: "imanelhamyani123@gmail.com",
  phone: "+212 770380225",
  location: "Rabat, Maroc",
  linkedin: "https://www.linkedin.com/in/Imane-Lhamyani",
  github: "https://github.com/Imane-Lhamyani",
  cv: "https://drive.google.com/file/d/1DsnmtYIOhR6sHYa_VKv5XkIx7L5kd_o_/view?usp=sharing",
  about: "Ingénieure en formation spécialisée en Data Science et Intelligence Artificielle. Compétente en modélisation prédictive, analyse exploratoire et déploiement de solutions ML end-to-end. Orientée résultats, capable de transformer des données complexes en insights stratégiques à forte valeur ajoutée.",
  stats: [
    { num: "4+", label: "Projets Data Science" },
    { num: "0.97", label: "ROC-AUC Meilleur modèle" },
    { num: "3", label: "Certifications" },
    { num: "2026", label: "Diplôme Ingénieure" },
  ],
  skills: [
    { name: "Python", level: 95 }, { name: "Machine Learning", level: 85 },
    { name: "XGBoost", level: 82 }, { name: "Pandas / NumPy", level: 88 },
    { name: "FastAPI", level: 72 }, { name: "Plotly Dash", level: 72 },
    { name: "SQL / NoSQL", level: 80 }, { name: "InfluxDB", level: 65 },
    { name: "Grafana", level: 65 }, { name: "Docker / Linux", level: 68 },
    { name: "Power BI", level: 70 }, { name: "C# / Java", level: 75 },
  ],
  projects: [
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
    { year: "2021", title: "Baccalauréat Sciences Physiques", sub: "Mention Bien", side: "left" },
    { year: "2022", title: "EMSI Rabat", sub: "Cycle Ingénieur — IA & Data Science", side: "right" },
    { year: "2024", title: "Stage SOFRECOM Maroc", sub: "Cloud & Monitoring · InfluxDB · Grafana", side: "left" },
    { year: "2026", title: "Diplôme Ingénieure", sub: "Génie Informatique, IA & Data Science", side: "right" },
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

function Reveal({ children, delay = 0, direction = "up" }) {
  const [ref, inView] = useInView();
  const transforms = { up: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)" };
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : transforms[direction], transition: `all 0.9s cubic-bezier(.16,1,.3,1) ${delay}ms` }}>
      {children}
    </div>
  );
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
    navBg:      dark ? "rgba(13,17,23,0.92)" : "rgba(250,250,248,0.92)",
    tag:        dark ? "#1e293b" : "#f0ece6",
    tagText:    dark ? "#94a3b8" : "#6b5b4e",
    heroBg:     dark ? "linear-gradient(160deg,#0d1117 60%,#0f1923 100%)" : "linear-gradient(160deg,#fafaf8 60%,#f0ece6 100%)",
    contactBg:  dark ? "#060c18" : "#1a364d",
    footerBg:   dark ? "#030508" : "#111d27",
    barBg:      dark ? "#1e293b" : "#e8e4de",
    bigText:    dark ? "rgba(147,197,253,0.04)" : "rgba(26,54,77,0.04)",
    tlCard:     dark ? "#161f2e" : "#ffffff",
    tlShadow:   dark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 24px rgba(26,54,77,0.06)",
    inputBorder:dark ? "rgba(255,255,255,0.12)" : "rgba(250,250,248,0.2)",
    scrollBar:  dark ? "#1e293b" : "#fafaf8",
    cursorColor:dark ? "#93c5fd" : "#1a364d",
  };

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(sy);
      setScrollPct((sy / docH) * 100);
      setShowTop(sy > 400);
      ["accueil","projets","parcours","competences","certifications","contact"].forEach(id => {
        const el = document.getElementById(id);
        if (el) { const r = el.getBoundingClientRect(); if (r.top <= 120 && r.bottom >= 120) setActive(id); }
      });
    };
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMove); };
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const navItems = [
    { id: "accueil", label: "Accueil" },
    { id: "projets", label: "Projets" },
    { id: "parcours", label: "Parcours" },
    { id: "competences", label: "Compétences" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.text, transition: "background 0.5s, color 0.5s", cursor: "none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #1a364d; border-radius: 2px; }
        html { scroll-behavior: smooth; }
        .cursor-dot { position:fixed; width:8px; height:8px; border-radius:50%; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); }
        .cursor-ring { position:fixed; width:36px; height:36px; border:1.5px solid; border-radius:50%; pointer-events:none; z-index:9998; transform:translate(-50%,-50%); transition:left 0.12s ease,top 0.12s ease; }
        .nav-btn { background:none; border:none; cursor:none; font-family:'Outfit',sans-serif; font-size:12px; font-weight:500; letter-spacing:0.8px; padding:8px 16px; border-radius:30px; transition:all 0.3s; text-transform:uppercase; }
        .project-row { display:flex; align-items:center; padding:30px 0; border-bottom:1px solid; cursor:none; transition:all 0.4s cubic-bezier(.16,1,.3,1); gap:28px; }
        .project-row:hover { padding-left:20px; }
        .proj-arrow { opacity:0; transform:translateX(-10px); transition:all 0.3s; font-size:18px; }
        .project-row:hover .proj-arrow { opacity:1; transform:translateX(0); }
        .skill-bar-bg { height:1.5px; border-radius:1px; overflow:hidden; margin-top:6px; }
        .skill-bar-fill { height:100%; border-radius:1px; transition:width 1.4s cubic-bezier(.16,1,.3,1); }
        .cert-item { padding:24px 0; border-bottom:1px solid; display:flex; align-items:center; gap:24px; transition:all 0.3s; }
        .cert-item:hover { padding-left:14px; }
        .contact-input { width:100%; padding:16px 0; background:transparent; border:none; border-bottom:1.5px solid; font-size:15px; font-family:'Outfit',sans-serif; color:#fafaf8; outline:none; transition:border-color 0.3s; }
        .contact-input:focus { border-bottom-color:rgba(250,250,248,0.7) !important; }
        .contact-input::placeholder { color:rgba(250,250,248,0.3); font-weight:300; }
        .btn-cv { background:#1a364d; color:#fafaf8; padding:10px 22px; border-radius:40px; font-size:11px; font-weight:600; font-family:'Outfit',sans-serif; letter-spacing:1.5px; text-transform:uppercase; border:none; cursor:none; transition:all 0.35s; text-decoration:none; display:inline-block; }
        .btn-cv:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(26,54,77,0.3); }
        .btn-dl { padding:15px 36px; border-radius:40px; font-size:12px; font-weight:600; font-family:'Outfit',sans-serif; letter-spacing:1.5px; text-transform:uppercase; border:none; cursor:none; transition:all 0.35s; text-decoration:none; display:inline-block; }
        .btn-dl:hover { transform:translateY(-2px); box-shadow:0 8px 32px rgba(26,54,77,0.25); }
        .btn-ol { padding:14px 36px; border-radius:40px; font-size:12px; font-weight:600; font-family:'Outfit',sans-serif; letter-spacing:1.5px; text-transform:uppercase; border:1.5px solid; cursor:none; transition:all 0.35s; display:inline-block; background:transparent; }
        .btn-ol:hover { transform:translateY(-2px); }
        .toggle { background:none; border:1.5px solid; border-radius:30px; padding:6px 14px; cursor:none; font-size:13px; transition:all 0.3s; display:flex; align-items:center; gap:6px; font-family:'Outfit',sans-serif; font-size:12px; font-weight:500; }
        .toggle:hover { transform:scale(1.05); }
        .back-top { position:fixed; bottom:32px; right:32px; z-index:400; width:44px; height:44px; border-radius:50%; border:none; cursor:none; display:flex; align-items:center; justify-content:center; font-size:18px; transition:all 0.35s; }
        .back-top:hover { transform:translateY(-4px); }
        @keyframes fadeUp { from{opacity:0;transform:translateY(60px)} to{opacity:1;transform:translateY(0)} }
        .h1{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.1s both}
        .h2{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.25s both}
        .h3{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.4s both}
        .h4{animation:fadeUp 1s cubic-bezier(.16,1,.3,1) 0.55s both}
        @keyframes grain{0%,100%{transform:translate(0,0)}10%{transform:translate(-2%,-3%)}30%{transform:translate(3%,-1%)}50%{transform:translate(-1%,2%)}70%{transform:translate(2%,3%)}90%{transform:translate(-3%,1%)}}
        .grain::after{content:'';position:fixed;inset:-50%;width:200%;height:200%;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");pointer-events:none;opacity:0.3;animation:grain 8s steps(10) infinite;z-index:1000}
      `}</style>

      {/* Cursor */}
      <div className="cursor-dot" style={{ left: cursor.x, top: cursor.y, background: T.cursorColor }} />
      <div className="cursor-ring" style={{ left: cursor.x, top: cursor.y, borderColor: `${T.cursorColor}44` }} />

      {/* Grain */}
      <div className="grain" />

      {/* Scroll progress */}
      <div style={{ position: "fixed", top: 0, left: 0, height: 2, width: `${scrollPct}%`, background: `linear-gradient(90deg, ${T.accentDeep}, #3b82f6)`, zIndex: 999, transition: "width 0.1s" }} />

      {/* Back to top */}
      {showTop && (
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: T.accentDeep, color: "#fafaf8", boxShadow: `0 4px 20px ${T.accentDeep}55` }}>↑</button>
      )}

      {/* NAVBAR */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 500, background: scrollY > 60 ? T.navBg : "transparent", backdropFilter: scrollY > 60 ? "blur(20px)" : "none", borderBottom: scrollY > 60 ? `1px solid ${T.border}` : "none", transition: "all 0.4s", padding: "16px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 500, fontSize: 20, color: T.accent, fontStyle: "italic", transition: "color 0.5s" }}>
            Imane Lhamyani
          </span>
          <div style={{ display: "flex", gap: 2 }}>
            {navItems.map(n => (
              <button key={n.id} className="nav-btn" onClick={() => scrollTo(n.id)}
                style={{ color: active === n.id ? T.accent : T.textMuted, background: active === n.id ? T.accentBg : "transparent", transition: "all 0.3s" }}>
                {n.label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button className="toggle" onClick={() => setDark(!dark)}
              style={{ borderColor: T.border, color: T.textMuted }}>
              {dark ? "☀️" : "🌙"} <span>{dark ? "Clair" : "Sombre"}</span>
            </button>
            <a href={DATA.cv} target="_blank" rel="noreferrer" className="btn-cv"
              style={{ background: T.accentDeep }}>CV →</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="accueil" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, position: "relative", overflow: "hidden", background: T.heroBg, transition: "background 0.5s" }}>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "38%", borderLeft: `1px solid ${T.border}`, opacity: 0.5, transition: "border-color 0.5s" }} />
        <div style={{ position: "absolute", right: 48, bottom: 48, fontFamily: "'Cormorant Garamond',serif", fontSize: 160, fontWeight: 300, color: T.bigText, lineHeight: 1, userSelect: "none", fontStyle: "italic", transition: "color 0.5s" }}>Data</div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px", width: "100%", display: "flex", alignItems: "center", gap: 80 }}>
          <div style={{ flex: 1 }}>
            <div className="h1" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
              <div style={{ width: 32, height: 1, background: T.gold }} />
              <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: T.gold }}>Portfolio · Data Science · IA</span>
            </div>
            <h1 className="h2" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 80, fontWeight: 300, color: T.text, lineHeight: 0.95, marginBottom: 32, transition: "color 0.5s" }}>
              Imane<br /><span style={{ fontStyle: "italic", color: T.accent, transition: "color 0.5s" }}>Lhamyani</span>
            </h1>
            <p className="h3" style={{ fontFamily: "'Outfit',sans-serif", fontSize: 15, color: T.textMuted, lineHeight: 1.8, maxWidth: 480, marginBottom: 48, fontWeight: 300, transition: "color 0.5s" }}>
              {DATA.about}
            </p>
            <div className="h4" style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <a href={DATA.cv} target="_blank" rel="noreferrer" className="btn-dl"
                style={{ background: T.accentDeep, color: "#fafaf8" }}>Télécharger CV</a>
              <button className="btn-ol" onClick={() => scrollTo("projets")}
                style={{ color: T.accent, borderColor: T.accent }}>Voir les projets</button>
            </div>
          </div>

          {/* Stats */}
          <div style={{ width: 280, flexShrink: 0 }}>
            {DATA.stats.map((s, i) => (
              <div key={i} className="h2" style={{ padding: "22px 0", borderBottom: `1px solid ${T.border}`, transition: "border-color 0.5s" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 44, fontWeight: 300, color: T.accent, lineHeight: 1, transition: "color 0.5s" }}>{s.num}</div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.textLight, marginTop: 4, fontWeight: 400, letterSpacing: 0.3, transition: "color 0.5s" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projets" style={{ padding: "120px 0", background: T.bg, transition: "background 0.5s" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginBottom: 64, paddingBottom: 32, borderBottom: `1px solid ${T.border}` }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 300, color: T.text }}>Projets Réalisés</h2>
              <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.textLight, letterSpacing: 2, textTransform: "uppercase" }}>({DATA.projects.length} projets)</span>
            </div>
          </Reveal>
          {DATA.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <div className="project-row" style={{ borderBottomColor: hoveredProject === p.id ? T.accent : T.border }}
                onMouseEnter={() => setHoveredProject(p.id)} onMouseLeave={() => setHoveredProject(null)}>
                <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: hoveredProject === p.id ? T.accent : T.textLight, minWidth: 32, transition: "color 0.3s", fontStyle: "italic" }}>{p.num}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 400, color: hoveredProject === p.id ? T.accent : T.text, marginBottom: 4, transition: "color 0.3s" }}>{p.title}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.textLight, letterSpacing: 0.3 }}>{p.subtitle}</div>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", maxWidth: 300, justifyContent: "flex-end" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ background: T.tag, color: T.tagText, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontFamily: "'Outfit',sans-serif", fontWeight: 600, transition: "background 0.5s, color 0.5s" }}>{t}</span>
                  ))}
                </div>
                <div style={{ textAlign: "right", minWidth: 72 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 300, color: T.accent }}>{p.metric}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: T.textLight, letterSpacing: 1, textTransform: "uppercase" }}>{p.metricLabel}</div>
                </div>
                <div className="proj-arrow" style={{ color: T.accent }}>→</div>
              </div>
              {hoveredProject === p.id && (
                <div style={{ padding: "18px 44px 24px", background: T.accentBg, borderRadius: 10, margin: "0 0 4px", transition: "background 0.5s" }}>
                  <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: T.textMuted, lineHeight: 1.75, fontWeight: 300 }}>{p.description}</p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section id="parcours" style={{ padding: "120px 0", background: T.bg2, transition: "background 0.5s" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 300, color: T.text, marginBottom: 64 }}>Parcours</h2>
          </Reveal>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: T.border2, transform: "translateX(-50%)", transition: "background 0.5s" }} />
            {DATA.timeline.map((t, i) => (
              <Reveal key={i} delay={i * 100} direction={t.side === "left" ? "left" : "right"}>
                <div style={{ display: "flex", justifyContent: t.side === "left" ? "flex-start" : "flex-end", marginBottom: 48, position: "relative" }}>
                  <div style={{ width: "44%", background: T.tlCard, border: `1px solid ${T.border}`, borderRadius: 16, padding: "24px 28px", boxShadow: T.tlShadow, transition: "background 0.5s, border-color 0.5s" }}>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: T.gold, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{t.year}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: T.text, marginBottom: 4 }}>{t.title}</div>
                    <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: T.textLight, fontWeight: 300 }}>{t.sub}</div>
                  </div>
                  <div style={{ position: "absolute", left: "50%", top: 28, transform: "translateX(-50%)", width: 10, height: 10, borderRadius: "50%", background: T.accentDeep, border: `2px solid ${T.bg2}`, boxShadow: `0 0 0 2px ${T.accentDeep}`, flexShrink: 0, transition: "background 0.5s, border-color 0.5s" }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="competences" style={{ padding: "120px 0", background: T.bg, transition: "background 0.5s" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 300, color: T.text, marginBottom: 64 }}>Compétences Techniques</h2>
          </Reveal>
          <div ref={skillsRef} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px 80px" }}>
            {DATA.skills.map((s, i) => (
              <div key={s.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 500, color: T.text, letterSpacing: 0.3, transition: "color 0.5s" }}>{s.name}</span>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 16, color: T.accent, transition: "color 0.5s" }}>{s.level}%</span>
                </div>
                <div className="skill-bar-bg" style={{ background: T.barBg }}>
                  <div className="skill-bar-fill" style={{ width: skillsInView ? `${s.level}%` : "0%", background: T.accentDeep, transitionDelay: `${i * 60}ms` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={{ padding: "120px 0", background: T.bg2, transition: "background 0.5s" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 300, color: T.text, marginBottom: 64 }}>Certifications Professionnelles</h2>
          </Reveal>
          {DATA.certifications.map((c, i) => (
            <Reveal key={i} delay={i * 80}>
              <div className="cert-item" style={{ borderBottomColor: T.border }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: T.textLight, minWidth: 40, fontStyle: "italic" }}>0{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: T.text, marginBottom: 4 }}>{c.name}</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.gold, fontWeight: 500, letterSpacing: 0.5 }}>{c.org} · {c.platform}</div>
                </div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: T.textLight, letterSpacing: 1 }}>{c.date}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "120px 0", background: T.contactBg, transition: "background 0.5s" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 48px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 52, fontWeight: 300, color: "#fafaf8", marginBottom: 16 }}>
              Travaillons<br /><span style={{ fontStyle: "italic" }}>ensemble</span>
            </h2>
            <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: "rgba(250,250,248,0.45)", marginBottom: 56, fontWeight: 300, lineHeight: 1.7 }}>
              Disponible pour des opportunités de stage, alternance ou collaboration en Data Science & IA.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: "flex", flexDirection: "column", gap: 28, marginBottom: 40 }}>
              <input className="contact-input" placeholder="Votre nom" style={{ borderBottomColor: "rgba(250,250,248,0.2)" }} />
              <input className="contact-input" placeholder="Votre email" type="email" style={{ borderBottomColor: "rgba(250,250,248,0.2)" }} />
              <textarea className="contact-input" placeholder="Votre message..." rows={4} style={{ borderBottomColor: "rgba(250,250,248,0.2)", resize: "none" }} />
            </div>
            <a href={`mailto:${DATA.email}`} className="btn-dl"
              style={{ background: "#fafaf8", color: "#1a364d", width: "100%", padding: 18, fontSize: 12, letterSpacing: 2, textAlign: "center", display: "block", borderRadius: 40 }}>
              ENVOYER PAR EMAIL →
            </a>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 64, paddingTop: 40, borderTop: "1px solid rgba(250,250,248,0.1)", flexWrap: "wrap", gap: 24 }}>
              {[
                { label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
                { label: "LinkedIn", value: "linkedin.com/in/Imane-Lhamyani", href: DATA.linkedin },
                { label: "GitHub", value: "github.com/Imane-Lhamyani", href: DATA.github },
              ].map(l => (
                <div key={l.label}>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 10, color: "rgba(250,250,248,0.3)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>{l.label}</div>
                  <a href={l.href} target="_blank" rel="noreferrer"
                    style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "rgba(250,250,248,0.65)", textDecoration: "none", fontWeight: 300, transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#fafaf8"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(250,250,248,0.65)"}>
                    {l.value}
                  </a>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: T.footerBg, padding: "28px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "background 0.5s" }}>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 16, color: "rgba(250,250,248,0.25)", fontStyle: "italic" }}>Imane Lhamyani</span>
        <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: "rgba(250,250,248,0.15)", letterSpacing: 1, textTransform: "uppercase" }}>© 2025 · Data Science & IA · Rabat</span>
      </footer>
    </div>
  );
}