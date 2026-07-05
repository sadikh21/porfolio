import { useEffect, useRef, useState } from "react";
import {
  Terminal,
  Server,
  Network,
  GanttChartSquare,
  Code2,
  Database,
  ShieldCheck,
  Mail,
  Link2,
  ChevronRight,
  Cpu,
  GitBranch,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Design tokens
// ---------------------------------------------------------------------------
const TOKENS = {
  bg: "#0B0F14",
  surface: "#121820",
  surfaceRaised: "#171F29",
  border: "#232D39",
  textPrimary: "#E7EDF3",
  textSecondary: "#8B98A6",
  textDim: "#5A6673",
  amber: "#F0A868",
  teal: "#4FB8AF",
};

const BOOT_LINES = [
  { prompt: "Mbaye Diouf:~$", cmd: "whoami" },
  { out: "sadikh — étudiant Licence 3 Informatique, UCAD" },
  { prompt: "sadikh@korommak:~$", cmd: "cat role.txt" },
  { out: "Développeur Full-Stack · Administrateur Systèmes" },
  { prompt: "sadikh@korommak:~$", cmd: "uptime" },
  { out: "en apprentissage continu — depuis toujours curieux du pourquoi" },
];

const SKILLS = [
  {
    icon: Code2,
    label: "Développement Web",
    items: ["React / Vite", "Django & DRF", "Architecture MVT", "REST APIs"],
  },
  {
    icon: Server,
    label: "Systèmes & Réseaux",
    items: ["Linux (compilation noyau)", "Samba", "OpenLDAP", "FreeRADIUS", "MariaDB"],
  },
  {
    icon: Network,
    label: "Systèmes Répartis",
    items: ["Java RMI", "Sockets TCP/UDP", "Architectures client-serveur"],
  },
  {
    icon: GanttChartSquare,
    label: "Gestion de Projet",
    items: ["Diagrammes de Gantt", "Réseaux PERT", "Méthode du chemin critique (CPM)"],
  },
];

const PROJECTS = [
  {
    id: "recopedago",
    tag: "Plateforme Web",
    title: "Plateforme Intelligente de Recommandation Pédagogique",
    desc: "Plateforme de recommandation de ressources pédagogiques personnalisées, bâtie avec React/Vite en frontend et Django REST Framework en backend.",
    stack: ["React", "Vite", "Django REST Framework"],
  },
  {
    id: "edushare",
    tag: "Plateforme Web",
    title: "EduShare — Darra ji",
    desc: "Plateforme de partage de ressources pédagogiques pour la Licence 3, pensée pour quatre rôles utilisateurs distincts, avec interface repensée et mode sombre.",
    stack: ["Django", "MVT", "UML"],
  },
  {
    id: "plateforme-sadikh",
    tag: "Plateforme Web",
    title: "plateforme_SADIKH",
    desc: "Workflow d'auto-inscription étudiants/enseignants avec validation par un administrateur et comptes en attente d'approbation.",
    stack: ["Django", "Auth", "Context Processors"],
  },
  {
    id: "infra",
    tag: "Systèmes",
    title: "Infrastructure Samba · LDAP · RADIUS · MariaDB",
    desc: "Déploiement d'une infrastructure complète d'authentification et de partage de fichiers sur Ubuntu 24.04, avec script d'installation automatisé et rapport détaillé.",
    stack: ["Samba", "OpenLDAP", "FreeRADIUS", "MariaDB", "Bash"],
  },
  {
    id: "kernel",
    tag: "Systèmes",
    title: "Compilation d'un noyau Linux personnalisé",
    desc: "Compilation du noyau Linux 6.9 depuis les sources sur une machine personnelle, avec résolution de contraintes d'espace disque et d'empaquetage Debian.",
    stack: ["Linux", "Kernel 6.9", "Debian packaging"],
  },
  {
    id: "gantt-pert",
    tag: "Gestion de Projet",
    title: "Visualisations Gantt & PERT interactives",
    desc: "Outils de visualisation de diagrammes de Gantt et de réseaux PERT avec analyse du chemin critique, pour des projets académiques de dix tâches et plus.",
    stack: ["CPM", "Visualisation de données"],
  },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ index, children }) {
  return (
    <div className="section-label">
      <span className="section-label-index">{index}</span>
      <span className="section-label-text">{children}</span>
      <span className="section-label-rule" />
    </div>
  );
}

function BootHero() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIdx >= BOOT_LINES.length) {
      const t = setTimeout(() => setDone(true), 300);
      return () => clearTimeout(t);
    }
    const line = BOOT_LINES[lineIdx];
    const full = line.cmd ?? line.out;
    if (charIdx < full.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), line.cmd ? 28 : 10);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, line.cmd ? 220 : 260);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx]);

  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="terminal">
          <div className="terminal-bar">
            <span className="dot dot-r" />
            <span className="dot dot-y" />
            <span className="dot dot-g" />
            <span className="terminal-title">sadikh@korommak — bash</span>
          </div>
          <div className="terminal-body">
            {BOOT_LINES.slice(0, lineIdx).map((l, i) =>
              l.cmd ? (
                <div className="tline" key={i}>
                  <span className="tprompt">{l.prompt}</span>
                  <span className="tcmd">{l.cmd}</span>
                </div>
              ) : (
                <div className="tline tout" key={i}>
                  {l.out}
                </div>
              )
            )}
            {lineIdx < BOOT_LINES.length && (
              <div className={`tline ${BOOT_LINES[lineIdx].cmd ? "" : "tout"}`}>
                {BOOT_LINES[lineIdx].cmd && (
                  <span className="tprompt">{BOOT_LINES[lineIdx].prompt}</span>
                )}
                <span className={BOOT_LINES[lineIdx].cmd ? "tcmd" : ""}>
                  {(BOOT_LINES[lineIdx].cmd ?? BOOT_LINES[lineIdx].out).slice(0, charIdx)}
                </span>
                <span className="caret" />
              </div>
            )}
          </div>
        </div>

        <div
          className="hero-text"
          style={{
            opacity: done ? 1 : 0,
            transform: done ? "translateY(0)" : "translateY(14px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <p className="eyebrow">
            <Cpu size={14} strokeWidth={2} />
            L3 Informatique · Université Cheikh Anta Diop de Dakar
          </p>
          <h1>
            Sadikh construit des systèmes,
            <br />
            du noyau à l'interface.
          </h1>
          <p className="lede">
            Développeur full-stack et administrateur systèmes en formation — à l'aise
            aussi bien dans une infrastructure Samba/LDAP que dans une API Django ou un
            diagramme de chemin critique.
          </p>
          <div className="hero-actions">
            <a href="#projets" className="btn btn-primary">
              Voir les projets <ChevronRight size={16} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="page">
      <style>{`
        * { box-sizing: border-box; }
        .page {
          --bg: ${TOKENS.bg};
          --surface: ${TOKENS.surface};
          --surface-raised: ${TOKENS.surfaceRaised};
          --border: ${TOKENS.border};
          --text: ${TOKENS.textPrimary};
          --text-secondary: ${TOKENS.textSecondary};
          --text-dim: ${TOKENS.textDim};
          --amber: ${TOKENS.amber};
          --teal: ${TOKENS.teal};
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          min-height: 100vh;
          line-height: 1.5;
        }
        .page h1, .page h2, .page h3 {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          letter-spacing: -0.02em;
          margin: 0;
        }
        .mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }

        a { color: inherit; text-decoration: none; }

        /* ---- layout shell ---- */
        .nav {
          position: sticky; top: 0; z-index: 20;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px clamp(20px, 5vw, 64px);
          background: rgba(11,15,20,0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
        }
        .nav-brand { display:flex; align-items:center; gap:8px; font-family:'JetBrains Mono', monospace; font-size:14px; color: var(--text); }
        .nav-brand .brand-dot { width:8px; height:8px; border-radius:50%; background: var(--amber); box-shadow: 0 0 10px var(--amber); }
        .nav-links { display:flex; gap: clamp(14px, 3vw, 28px); font-size: 13px; font-family:'JetBrains Mono', monospace; color: var(--text-secondary); }
        .nav-links a:hover { color: var(--amber); }

        section { padding: clamp(48px, 9vw, 96px) clamp(20px, 5vw, 64px); }

        /* ---- hero ---- */
        .hero { padding-top: clamp(56px, 10vw, 96px); }
        .hero-grid {
          display: grid; grid-template-columns: 1.05fr 1fr; gap: clamp(28px, 5vw, 56px);
          align-items: center; max-width: 1180px; margin: 0 auto;
        }
        @media (max-width: 880px) { .hero-grid { grid-template-columns: 1fr; } }

        .terminal {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 20px 60px -20px rgba(0,0,0,0.6);
        }
        .terminal-bar {
          display:flex; align-items:center; gap:8px;
          padding: 10px 14px; background: var(--surface-raised);
          border-bottom: 1px solid var(--border);
        }
        .dot { width:10px; height:10px; border-radius:50%; }
        .dot-r { background:#E5645A; } .dot-y { background:#E5B94E; } .dot-g { background:#5CB55A; }
        .terminal-title { margin-left: 8px; font-family:'JetBrains Mono', monospace; font-size:12px; color: var(--text-dim); }
        .terminal-body { padding: 20px 18px; min-height: 190px; font-family:'JetBrains Mono', monospace; font-size: 13.5px; }
        .tline { margin-bottom: 8px; white-space: pre-wrap; word-break: break-word; }
        .tprompt { color: var(--teal); margin-right: 8px; }
        .tcmd { color: var(--text); }
        .tout { color: var(--text-secondary); padding-left: 0; }
        .caret { display:inline-block; width:7px; height:15px; background: var(--amber); margin-left:2px; vertical-align:-2px; animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }

        .hero-text .eyebrow {
          display:flex; align-items:center; gap:8px;
          font-family:'JetBrains Mono', monospace; font-size: 12.5px;
          color: var(--amber); text-transform: uppercase; letter-spacing: 0.06em;
          margin: 0 0 18px 0;
        }
        .hero-text h1 { font-size: clamp(30px, 4vw, 44px); font-weight: 600; color: var(--text); }
        .hero-text .lede { margin-top: 18px; color: var(--text-secondary); font-size: 16px; max-width: 46ch; }
        .hero-actions { display:flex; gap: 14px; margin-top: 30px; flex-wrap: wrap; }
        .btn { display:inline-flex; align-items:center; gap:6px; padding: 11px 20px; border-radius: 8px; font-size: 14px; font-weight: 600; border: 1px solid transparent; transition: all 0.2s ease; }
        .btn-primary { background: var(--amber); color: #1A1206; }
        .btn-primary:hover { filter: brightness(1.08); transform: translateY(-1px); }
        .btn-ghost { border-color: var(--border); color: var(--text); }
        .btn-ghost:hover { border-color: var(--teal); color: var(--teal); }

        /* ---- section label ---- */
        .section-label { display:flex; align-items:center; gap:12px; margin-bottom: 38px; max-width: 1180px; margin-left:auto; margin-right:auto; }
        .section-label-index { font-family:'JetBrains Mono', monospace; color: var(--amber); font-size: 13px; }
        .section-label-text { font-family:'JetBrains Mono', monospace; font-size: 13px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.08em; white-space: nowrap; }
        .section-label-rule { height: 1px; background: var(--border); flex: 1; }

        .container { max-width: 1180px; margin: 0 auto; }

        /* ---- about ---- */
        .about-body { color: var(--text-secondary); font-size: 16px; max-width: 68ch; }
        .about-body strong { color: var(--text); font-weight: 600; }

        /* ---- skills ---- */
        .skills-grid { display:grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        @media (max-width: 980px) { .skills-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .skills-grid { grid-template-columns: 1fr; } }
        .skill-card {
          background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
          padding: 22px; transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .skill-card:hover { border-color: var(--teal); transform: translateY(-3px); }
        .skill-icon { width:38px; height:38px; border-radius:9px; display:flex; align-items:center; justify-content:center; background: var(--surface-raised); color: var(--teal); margin-bottom: 16px; }
        .skill-card h3 { font-size: 15.5px; margin-bottom: 12px; }
        .skill-card ul { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:7px; }
        .skill-card li { font-size: 13.5px; color: var(--text-secondary); font-family:'JetBrains Mono', monospace; }

        /* ---- projects ---- */
        .projects-grid { display:grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        @media (max-width: 980px) { .projects-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 660px) { .projects-grid { grid-template-columns: 1fr; } }
        .project-card {
          background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
          padding: 22px; display:flex; flex-direction:column; height: 100%;
          transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }
        .project-card:hover { border-color: var(--amber); transform: translateY(-4px); box-shadow: 0 16px 40px -18px rgba(240,168,104,0.25); }
        .project-tag { font-family:'JetBrains Mono', monospace; font-size: 11px; color: var(--amber); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 12px; }
        .project-card h3 { font-size: 16.5px; margin-bottom: 10px; }
        .project-card p { font-size: 13.5px; color: var(--text-secondary); flex: 1; margin: 0 0 16px 0; }
        .stack-row { display:flex; flex-wrap:wrap; gap:6px; }
        .stack-chip { font-family:'JetBrains Mono', monospace; font-size: 11px; color: var(--text-dim); border: 1px solid var(--border); border-radius: 5px; padding: 3px 8px; }

        /* ---- experience ---- */
        .exp-card {
          background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
          padding: 28px; display:flex; gap: 20px; align-items:flex-start;
        }
        .exp-icon { width:44px; height:44px; border-radius:10px; background: var(--surface-raised); color: var(--amber); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .exp-card h3 { font-size: 17px; margin-bottom: 6px; }
        .exp-org { font-family:'JetBrains Mono', monospace; font-size: 12.5px; color: var(--teal); margin-bottom: 12px; }
        .exp-card p { color: var(--text-secondary); font-size: 14px; max-width: 65ch; }

        /* ---- contact ---- */
        .contact-inner { text-align:center; max-width: 640px; margin: 0 auto; }
        .contact-inner h2 { font-size: clamp(26px, 3.4vw, 36px); margin-bottom: 16px; }
        .contact-inner p { color: var(--text-secondary); font-size: 15px; margin-bottom: 32px; }
        .contact-links { display:flex; justify-content:center; gap: 14px; flex-wrap: wrap; }
        .clink { display:flex; align-items:center; gap:8px; padding: 11px 18px; border: 1px solid var(--border); border-radius: 8px; font-size: 13.5px; font-family:'JetBrains Mono', monospace; transition: all 0.2s ease; }
        .clink:hover { border-color: var(--amber); color: var(--amber); transform: translateY(-1px); }

        footer { padding: 28px clamp(20px,5vw,64px); border-top: 1px solid var(--border); text-align:center; color: var(--text-dim); font-family:'JetBrains Mono', monospace; font-size:12px; }
      `}</style>

      <nav className="nav">
        <div className="nav-brand">
          <span className="brand-dot" />
          sadikh<span style={{ color: TOKENS.textDim }}>@korommak</span>
        </div>
        <div className="nav-links">
          <a href="#apropos">À propos</a>
          <a href="#competences">Compétences</a>
          <a href="#projets">Projets</a>
          <a href="#experience">Expérience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <BootHero />

      <section id="apropos">
        <div className="container">
          <SectionLabel index="01">À propos</SectionLabel>
          <Reveal>
            <p className="about-body">
              Actuellement en <strong>Licence 3 Informatique</strong> à l'Université Cheikh
              Anta Diop de Dakar, je navigue entre plusieurs couches de la stack technique :
              de la <strong>compilation d'un noyau Linux</strong> jusqu'à la conception
              d'interfaces web en React. J'aime comprendre le pourquoi des choses avant le
              comment — un réflexe qui me sert autant en administration systèmes qu'en
              gestion de projet. Je complète actuellement mon parcours par un stage à la{" "}
              <strong>Direction de la Protection et de la Surveillance des Pêches (DPSP)</strong>{" "}
              à Dakar.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="competences">
        <div className="container">
          <SectionLabel index="02">Compétences</SectionLabel>
          <div className="skills-grid">
            {SKILLS.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="skill-card">
                  <div className="skill-icon">
                    <s.icon size={19} strokeWidth={2} />
                  </div>
                  <h3>{s.label}</h3>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>· {it}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projets">
        <div className="container">
          <SectionLabel index="03">Projets</SectionLabel>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <div className="project-card">
                  <span className="project-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="stack-row">
                    {p.stack.map((s) => (
                      <span className="stack-chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="container">
          <SectionLabel index="04">Expérience</SectionLabel>
          <Reveal>
            <div className="exp-card">
              <div className="exp-icon">
                <ShieldCheck size={20} strokeWidth={2} />
              </div>
              <div>
                <h3>Stagiaire</h3>
                <div className="exp-org">
                  Direction de la Protection et de la Surveillance des Pêches (DPSP) — Corniche Ouest, Dakar
                </div>
                <p>
                  Immersion dans l'organisation d'une direction publique : structure
                  organisationnelle, missions des divisions (DSPA, DOPS, DIC) et bureaux
                  rattachés, à travers l'étude de documents administratifs officiels.
                  Rédaction d'un rapport de stage complet.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact">
        <div className="contact-inner">
          <Reveal>
            <h2>Discutons</h2>
            <p>Ouvert aux opportunités de stage, de collaboration ou simplement pour échanger.</p>
            <div className="contact-links">
              <a className="clink" href="mailto:ton.email@example.com">
                <Mail size={15} /> ton.email@example.com
              </a>
             <a className="clink" href="https://github.com/ton-pseudo" target="_blank" rel="noreferrer">
  <Link2 size={15} /> GitHub
</a>
<a className="clink" href="https://linkedin.com/in/ton-profil" target="_blank" rel="noreferrer">
  <Link2 size={15} /> LinkedIn
</a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        <span className="mono">sadikh@korommak</span> — UCAD, Dakar · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
