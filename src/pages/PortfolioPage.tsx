import { ThemeStage, headlines } from "@/ThemeStage";
import { useExperienceTheme } from "@/theme-experience";
import { ThemeMenu } from "@/ThemeMenu";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Github,
  Home,
  Linkedin,
  MapPin,
  Menu,
  X,
  Play,
} from "lucide-react";
import { site, type Project } from "@/config/site";
import { GitHubGraph } from "@/components/github-graph";
import { Icon } from "@iconify/react";
import { getSkillIcon } from "@/lib/skill-icons";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="folio-project-actions">
      {project.links.live && (
        <a href={project.links.live} target="_blank" rel="noreferrer">
          Live site <ArrowUpRight size={14} />
        </a>
      )}
      {!project.links.live && project.links.video && (
        <a href={project.links.video} target="_blank" rel="noreferrer">
          Watch preview <Play size={13} fill="currentColor" />
        </a>
      )}
      {project.links.source && (
        <a href={project.links.source} target="_blank" rel="noreferrer">
          Source <Github size={14} />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion();
  const [stackExpanded, setStackExpanded] = useState(false);
  const visibleStack = stackExpanded ? project.stack : project.stack.slice(0, 5);
  return (
    <motion.article
      id={`project-${index + 1}`}
      className={`folio-project-card folio-project-${index + 1}`}
      initial={reduceMotion ? false : { opacity: 0, y: 34, rotateX: 3, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay: Math.min(index * 0.1, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduceMotion ? undefined : { y: -7, scale: 1.012, transition: { duration: 0.24, ease: "easeOut" } }}
      style={{ transformPerspective: 1100, transformOrigin: "center bottom" }}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
      }}
    >
      <a
        className="folio-project-image"
        href={project.links.live || project.links.video || project.links.source}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
          />
        ) : (
          <div className="folio-project-placeholder">{project.title}</div>
        )}
        <span className="folio-project-open">
          <ArrowUpRight size={18} />
        </span>
      </a>
      <div className="folio-project-body">
        <div className="folio-project-heading">
          <div>
            <p className="folio-eyebrow">
              PROJECT <span>·</span> {project.year} <span>·</span>{" "}
              {project.stack.slice(0, 2).join(" / ")}
            </p>
            <h3>{project.title}</h3>
          </div>
          <ArrowDownRight className="folio-project-arrow" size={22} />
        </div>
        <p className="folio-project-blurb">{project.blurb}</p>
        <div className="folio-tags">
          {visibleStack.map((item) => (
            <span key={item}>{item}</span>
          ))}
          {project.stack.length > 5 && (
            <button
              type="button"
              className="folio-tags-toggle"
              aria-expanded={stackExpanded}
              onClick={() => setStackExpanded((expanded) => !expanded)}
            >
              {stackExpanded ? (
                <>Show less <ChevronUp size={12} /></>
              ) : (
                <>+{project.stack.length - 5} more <ChevronDown size={12} /></>
              )}
            </button>
          )}
        </div>
        {project.story && (
          <details className="folio-project-details">
            <summary>Implementation notes</summary>
            <div>
              {project.story.split("\n\n").map((paragraph) => (
                <p key={paragraph}><strong>{paragraph.slice(0, paragraph.indexOf(":"))}:</strong>{paragraph.slice(paragraph.indexOf(":") + 1)}</p>
              ))}
            </div>
          </details>
        )}
        <ProjectActions project={project} />
      </div>
    </motion.article>
  );
}

function Activity() {
  return (
    <section className="folio-section folio-activity" id="activity">
      <div className="folio-section-head" data-reveal="rise">
        <div>
          <p className="folio-eyebrow">Open source &amp; practice</p>
          <h2>Made in public.</h2>
        </div>
        <a
          className="folio-text-link"
          href={site.socials.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub profile <ArrowUpRight size={15} />
        </a>
      </div>
      <GitHubGraph />
    </section>
  );
}

function highlightCode(code: string) {
  const tokenPattern = /(\"[^\"]*\"|'[^']*'|\b(?:async|await|const|return|function)\b|\b(?:name|role|focus|location|stack|response|contents|text|prompt|history)\b(?=\s*:))/g;
  return code.split(tokenPattern).map((part, index) => {
    if (/^(\"[^\"]*\"|'[^']*')$/.test(part)) return <span className="folio-code-string" key={index}>{part}</span>;
    if (/^(async|await|const|return|function)$/.test(part)) return <span className="folio-code-keyword" key={index}>{part}</span>;
    if (/^(name|role|focus|location|stack|response|contents|text|prompt|history)$/.test(part)) return <span className="folio-code-property" key={index}>{part}</span>;
    return part;
  });
}

function CodeTerminal() {
  const projects = site.projects.map((project) => project.title);
  const snippets = [
    {
      file: "~/sourav/src/config/site.ts",
      code: `const sourav = {
  name: "Sourav",
  role: "Full Stack Developer",
  focus: "Backend development + DSA",
  location: "Kolkata onsite / remote",
  stack: ["React", "TypeScript", "React Native"]
};

export default sourav;`,
    },
    {
      file: "~/sourav/src/config/site.ts",
      code: `const projects = [\n${projects.map((title) => `  "${title}",`).join("\n")}\n];`,
    },
  ];
  const [visible, setVisible] = useState(0);
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const snippet = snippets[snippetIndex];

  useEffect(() => {
    const terminal = terminalRef.current;
    if (!terminal) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting && !document.hidden),
      { rootMargin: "120px" },
    );
    const updateVisibility = () => {
      if (document.hidden) {
        setIsInView(false);
        return;
      }
      const bounds = terminal.getBoundingClientRect();
      setIsInView(bounds.bottom > 0 && bounds.top < window.innerHeight);
    };

    observer.observe(terminal);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(snippet.code.length);
      return;
    }
    let position = 0;
    let timer = 0;
    setVisible(0);
    const typeNext = () => {
      if (position >= snippet.code.length) {
        timer = window.setTimeout(() => {
          position = 0;
          setVisible(0);
          setSnippetIndex((index) => (index + 1) % snippets.length);
          timer = window.setTimeout(typeNext, 500);
        }, 1500);
        return;
      }
      position = Math.min(position + 2, snippet.code.length);
      setVisible(position);
      timer = window.setTimeout(typeNext, 70);
    };
    timer = window.setTimeout(typeNext, 500);
    return () => window.clearTimeout(timer);
  }, [isInView, snippet.code.length, snippetIndex]);

  return (
    <div ref={terminalRef} className="folio-code-window" aria-label="Animated code preview">
      <div className="folio-code-topbar">
        <span className="folio-code-dots"><i /><i /><i /></span>
        <span>{snippet.file}</span>
        <span className="folio-code-live"><i /> LIVE</span>
      </div>
      <pre aria-hidden="true"><code className="folio-code-syntax">{highlightCode(snippet.code.slice(0, visible))}<span className="folio-code-cursor" /></code></pre>
      <div className="folio-code-status"><span>UTF-8</span><span>TypeScript</span><span>⌘ + ENTER</span></div>
      <span className="folio-code-orbit" aria-hidden="true" />
    </div>
  );
}

export function PortfolioPage({ archive = false }: { archive?: boolean }) {
  const { theme } = useExperienceTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileNavButtonRef = useRef<HTMLButtonElement>(null);
  const [menuHovered, setMenuHovered] = useState(false);
  const [menuFocused, setMenuFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [kolkataTime, setKolkataTime] = useState("");
  const touchMenuRef = useRef(false);
  const hoverArmedRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const menuVisible = menuOpen || menuHovered || menuFocused;
  const projects = archive ? site.projects : site.projects.slice(0, 4);
  const featuredProjects = site.projects.slice(0, 4);
  const moreProjects = site.projects.slice(4);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMobileNavOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        mobileNavButtonRef.current?.focus();
      }
    };
    const media = window.matchMedia("(max-width: 700px)");
    const onResize = () => { if (!media.matches) setMobileNavOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onResize);
    };
  }, [mobileNavOpen]);
  useEffect(() => {
    const updateScrollState = () => {
      const mobile = window.matchMedia("(max-width: 700px)").matches;
      setScrolled(window.scrollY > (mobile ? 96 : 0));
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);
  useEffect(() => {
    hoverArmedRef.current = false;
    if (!scrolled) setMenuOpen(false);
  }, [scrolled]);
  useEffect(() => {
    const query = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => { touchMenuRef.current = query.matches; };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const updateTime = () => setKolkataTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date()));
    updateTime();
    const timer = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!touchMenuRef.current || !menuOpen) return;
    const closeOnScroll = () => setMenuOpen(false);
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest(".folio-floating-menu")) setMenuOpen(false);
    };
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("scroll", closeOnScroll);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [menuOpen]);
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".portfolio-v2 [data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [archive, theme.id]);

  return (
    <div className="portfolio-v2">
      <div className="folio-ambient" aria-hidden="true">
        <span className="folio-ambient-glow folio-ambient-glow-a" />
        <span className="folio-ambient-glow folio-ambient-glow-b" />
        <span className="folio-ambient-glow folio-ambient-glow-c" />
      </div>
      <header ref={headerRef} className="folio-header">
        <div className="folio-header-inner">
          <a
            className="folio-wordmark"
            href={archive ? "/" : "#top"}
            aria-label="Sourav home"
          >
            <b>Sourav</b>
          </a>
          <nav id="portfolio-main-nav" className={`folio-top-nav${mobileNavOpen ? " mobile-nav-open" : ""}`} aria-label="Main navigation">
            {[
              ["About", "#about"],
              ["Projects", "#work"],
              ["Timeline", "#experience"],
              ["Tech Stack", "#skills"],
              ["Contact", "#contact"],
            ].map(([label, target]) => (
              <a key={target} href={archive ? `/${target}` : target} onClick={() => setMobileNavOpen(false)}>{label}</a>
            ))}
          </nav>
          <button
            ref={mobileNavButtonRef}
            className="folio-mobile-nav-toggle"
            type="button"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            aria-controls="portfolio-main-nav"
            onClick={() => setMobileNavOpen(open => !open)}
          >
            {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="folio-header-actions">
          <ThemeMenu />
          <a className="folio-resume" href={site.socials.resume} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={14} />
          </a>
          </div>
        </div>
      </header>

      {scrolled && <ThemeMenu floating />}
      {scrolled && (
        <div
          className={`folio-floating-menu${menuVisible ? " is-open" : ""}`}
          onMouseEnter={() => {
            if (!touchMenuRef.current && hoverArmedRef.current) setMenuHovered(true);
          }}
          onMouseMove={() => {
            if (!touchMenuRef.current) {
              hoverArmedRef.current = true;
              setMenuHovered(true);
            }
          }}
          onMouseLeave={() => {
            hoverArmedRef.current = false;
            if (!touchMenuRef.current) setMenuHovered(false);
          }}
          onFocus={() => setMenuFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMenuFocused(false);
          }}
        >
          <div className="folio-menu-top">
            <a
              className="folio-menu-home"
              href={archive ? "/" : "#top"}
              aria-label="Home"
              title="Home"
              onClick={() => setMenuOpen(false)}
            >
              <Home size={19} strokeWidth={1.8} />
            </a>
            <button
              className="folio-menu-toggle"
              type="button"
              aria-label={menuVisible ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuVisible}
              onClick={() => {
                setMenuOpen((open) => !open);
                setMenuHovered(false);
                setMenuFocused(false);
              }}
            >
              <span /><span /><span />
            </button>
          </div>
          <nav aria-label="Quick navigation">
            {[
              ["About", "#about"],
              ["Projects", "#work"],
              ["Timeline", "#experience"],
              ["Tech Stack", "#skills"],
              ["Contact", "#contact"],
            ].map(([label, target]) => (
              <a key={target} href={archive ? `/${target}` : target} onClick={() => setMenuOpen(false)}>
                {label}<ArrowUpRight size={15} />
              </a>
            ))}
          </nav>
        </div>
      )}

      {archive ? (
        <main className="folio-archive" id="top">
          <div className="folio-archive-top">
            <Link to="/" className="folio-text-link">
              <ArrowDownRight size={15} className="folio-back-arrow" /> Back to
              home
            </Link>
            <p className="folio-eyebrow">Selected work · 2025—26</p>
          </div>
          <div className="folio-section-head folio-archive-title">
            <div>
              <p className="folio-eyebrow">A few things I’ve made</p>
              <h1>
                Projects<span>.</span>
              </h1>
            </div>
            <p>
              Web experiences, useful tools, and small experiments built with
              care.
            </p>
          </div>
          <div className="folio-project-grid folio-archive-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </main>
      ) : (
        <main id="top">
          <section className="folio-hero">
            
            <motion.div
              className="folio-hero-orbit"
              aria-hidden="true"
              animate={reduceMotion ? undefined : { x: [0, 24, -12, 0], y: [0, -18, 12, 0], scale: [1, 1.08, 0.96, 1] }}
              transition={reduceMotion ? undefined : { duration: 18, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="folio-orbit-ring folio-orbit-ring-a" />
              <span className="folio-orbit-ring folio-orbit-ring-b" />
              <span className="folio-orbit-core" />
            </motion.div>
            <div className="folio-hero-copy">
              <p className="folio-hero-identity">Sourav Banerjee · Full Stack Developer</p>
              <p className="folio-kicker">
                <span /> OPEN TO JUNIOR & INTERNSHIP ROLES
              </p>
              {theme.id === "original" ? (
                <h1>
                  <span className="theme-headline-line">I make the</span>
                  <span className="theme-headline-line">web <em>work</em></span>
                  <span className="theme-headline-line">for people<span className="folio-period">.</span></span>
                </h1>
              ) : (
                <h1>
                  <span className="theme-headline-line">{headlines[theme.id][0]}</span>
                  <span className="theme-headline-line"><em>{headlines[theme.id][1]}</em></span>
                  <span className="theme-headline-line">{headlines[theme.id][2]}<span className="folio-period">.</span></span>
                </h1>
              )}
              <div className="folio-hero-foot">
                <p>
                  MERN stack developer building thoughtful web and mobile experiences. Currently deepening backend fundamentals and DSA.
                </p>
                <div className="folio-hero-actions">
                  <a className="folio-hero-cta" href="#work">
                    Explore my work <ArrowDown size={15} />
                  </a>
                  <a className="folio-hero-resume" href={site.socials.resume} target="_blank" rel="noreferrer">
                    Resume <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <div className="folio-location">
                <MapPin size={14} /> Kolkata, India <span>·</span> Onsite in
                Kolkata or remote
              </div>
            </div>
            <ThemeStage><CodeTerminal /></ThemeStage>
          </section>

          <section className="folio-intro-band" id="about" data-reveal="rise">
            <div className="folio-intro-label">
              <p>A LITTLE ABOUT ME</p>
              <h2>From people<br />to <em>products.</em></h2>
            </div>
            <div className="folio-intro-copy">
              <p className="folio-intro-lead">{site.about[0]}</p>
              <div className="folio-intro-sub">
                {site.about.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="folio-facts">
                {site.tldr.map((fact) => (
                  <span key={fact}>
                    <i />
                    {fact}
                  </span>
                ))}
              </div>
            </div>
            <aside className="folio-years">
              <strong>
                3.5<sup>+</sup>
              </strong>
              <span>
                years learning
                <br />
                by building
              </span>
              <div className="folio-now">
                <b>Currently</b>
                <span>Building · {site.status.nowBuilding}</span>
                <span>Learning · {site.status.nowLearning}</span>
              </div>
            </aside>
          </section>

          <section className="folio-section folio-work" id="work">
            <div className="folio-section-head" data-reveal="rise">
              <div>
                <p className="folio-eyebrow">Selected work</p>
                <h2>
                  Things I’ve
                  <br className="folio-mobile-break" /> put into the world
                  <span>.</span>
                </h2>
              </div>
              <p>
                A selection of web and mobile builds. Open the implementation
                notes to see the user flows, state choices, and integrations
                behind each project.
              </p>
            </div>
            <div className="folio-project-grid">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
            <div className="folio-more-work">
              <div>
                <p className="folio-eyebrow">More experiments</p>
                <h3>There’s more where that came from.</h3>
              </div>
              <div className="folio-more-list">
                {moreProjects.map((project, i) => (
                  <div className="folio-more-row" key={project.title}>
                    <Link to={`/all-projects#project-${i + 5}`}>
                      {project.title}
                      <ArrowUpRight size={16} />
                    </Link>
                    <span>{project.year}</span>
                  </div>
                ))}
              </div>
              <Link className="folio-outline-button" to="/all-projects">
                Browse all projects <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>

          <section className="folio-experience" id="experience" data-reveal="rise">
            <div className="folio-experience-inner">
              <div className="folio-experience-intro">
                <p className="folio-eyebrow">The journey</p>
                <h2>
                  Different path.
                  <br />
                  <em>Same curiosity.</em>
                </h2>
                <p>
                  From people and process to products and code. Every chapter
                  taught me something I now bring to the work.
                </p>
              </div>
              <div className="folio-timeline">
                {site.experience.map((job, index) => (
                  <motion.article
                    className="folio-timeline-item"
                    key={job.company}
                    initial={reduceMotion ? false : { opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={reduceMotion ? undefined : { x: 6, transition: { duration: 0.2 } }}
                  >
                    <div className="folio-timeline-meta">
                      <time>{job.period}</time>
                    </div>
                    <div>
                      <h3>{job.role}</h3>
                      <p className="folio-company">
                        {job.company}
                        {job.url && (
                          <>
                            {" "}
                            <a
                              href={job.url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Visit ${job.company}`}
                            >
                              <ArrowUpRight size={14} />
                            </a>
                          </>
                        )}
                      </p>
                      <p className="folio-timeline-description">{job.blurb}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section className="folio-skills" id="skills">
            <div className="folio-skills-head" data-reveal="left">
              <p className="folio-eyebrow">Tools I reach for</p>
              <h2>
                A growing
                <br />
                <em>toolbox.</em>
              </h2>
              <p>
                Frontend tools used in projects, alongside backend technologies currently in progress.
              </p>
            </div>
            <div className="folio-skills-list" data-reveal="right">
              {[
                { title: "Frontend", skills: ["React", "React Native", "Next.js", "Redux", "Tailwind CSS", "Bootstrap", "JQuery", "Vite"] },
                { title: "Languages", skills: ["TypeScript", "JavaScript", "Python", "HTML", "CSS", "SCSS"] },
                { title: "Backend · learning", skills: ["Node.js", "Express.js", "REST APIs", "GraphQL"] },
                { title: "Databases · learning", skills: ["MongoDB", "PostgreSQL", "MySQL"] },
                { title: "Tools", skills: ["Git", "GitHub", "Deno", "Expo"] },
              ].map((group) => (
                <motion.div
                  className="folio-skill-group"
                  key={group.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: Math.min(group.skills.length * 0.018, 0.12), ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3>{group.title}</h3>
                  <div className="folio-skill-items">
                    {group.skills.map((skill) => {
                      const { icon, className } = getSkillIcon(skill, "dark");
                      return (
                        <span key={skill}>
                          <Icon icon={icon} width={19} height={19} className={`folio-skill-icon ${className || ""}`} aria-hidden="true" />
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
              <p className="folio-learning-note">Currently learning: backend fundamentals and data structures &amp; algorithms.</p>
            </div>
          </section>

          <Activity />

          <section className="folio-contact" id="contact">
            <figure className="folio-contact-portrait" data-reveal="left">
              <div className="folio-contact-image-frame">
                <img src="/contact-portrait.png" alt={site.name} loading="lazy" />
              </div>
              <figcaption>
                <div>
                  <strong>{site.name}</strong>
                  <span>Full Stack Developer · MERN</span>
                </div>
                <i><span /> Available</i>
              </figcaption>
            </figure>
            <div className="folio-contact-copy" data-reveal="right">
              <p className="folio-eyebrow">Your next teammate?</p>
              <h2>
                Have a good
                <br />
                problem?
              </h2>
              <p>
                I’m open to junior web developer and internship roles, onsite in
                Kolkata or remote. If you’re building something interesting, I’d
                love to hear about it.
              </p>
              <a className="folio-contact-email" href={site.socials.email}>
                {site.email}
                <ArrowUpRight size={17} />
              </a>
              <div className="folio-socials">
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
                </a>
                <a href={site.socials.github} target="_blank" rel="noreferrer">
                  <Github size={15} /> GitHub <ArrowUpRight size={13} />
                </a>
                <a href={site.socials.twitter} target="_blank" rel="noreferrer">
                  X <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="folio-site-footer">
        <a className="folio-footer-brand" href={archive ? "/#top" : "#top"} aria-label="Back to home">Sourav<span>© {new Date().getFullYear()}</span></a>
        <div className="folio-footer-local"><span><MapPin size={14} /> Kolkata, India</span><span><i /> {kolkataTime || "Kolkata time"} IST</span></div>
        <a className="folio-back-top" href={archive ? "/#top" : "#top"} title="Back on top" aria-label="Back on top"><ArrowUp size={17} /></a>
      </footer>
    </div>
  );
}

