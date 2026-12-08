import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  avatars,
  copy,
  fillRow,
  projects,
  prompts,
  toolTape,
  type Category,
  type Copy,
  type Lang,
  type Project,
} from "./content";

const NAV_IDS = ["top", "projects", "process", "why"];

function useInView<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin, threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return { ref, on };
}

function useCount(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1200);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return value;
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function Mark({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <rect width="48" height="48" rx="14" fill="#0a0f1e" />
      <rect x="8" y="11" width="32" height="20" rx="3" fill="none" stroke="#8fc2ff" strokeWidth="1.7" />
      <path d="M20 16.2v9.6l9-4.8-9-4.8z" fill="#2a9be2" />
      <path d="M10 36.5h28" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function FlagUS() {
  return (
    <svg viewBox="0 0 38 26" aria-hidden>
      <rect width="38" height="26" fill="#B22234" />
      <rect y="2" width="38" height="2" fill="#fff" />
      <rect y="6" width="38" height="2" fill="#fff" />
      <rect y="10" width="38" height="2" fill="#fff" />
      <rect y="14" width="38" height="2" fill="#fff" />
      <rect y="18" width="38" height="2" fill="#fff" />
      <rect y="22" width="38" height="2" fill="#fff" />
      <rect width="16" height="14" fill="#3C3B6E" />
    </svg>
  );
}

function FlagIN() {
  return (
    <svg viewBox="0 0 38 26" aria-hidden>
      <rect width="38" height="9" fill="#FF9933" />
      <rect y="9" width="38" height="8" fill="#fff" />
      <rect y="17" width="38" height="9" fill="#138808" />
      <circle cx="19" cy="13" r="3.2" fill="none" stroke="#000080" strokeWidth="0.7" />
    </svg>
  );
}

function Cta({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
}: {
  children: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost" | "dark" | "white";
  className?: string;
}) {
  const cls = `cta cta-${variant} ${className}`;
  const inner = (
    <>
      {variant === "primary" && <span className="cta-fill" aria-hidden />}
      <span className="cta-label">{children}</span>
      <span className="cta-chip">
        <Arrow />
      </span>
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

function SmartVideo({ src, poster, active }: { src: string; poster: string; active: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [seen, setSeen] = useState(false);
  const [bad, setBad] = useState(false);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active && seen) v.play().catch(() => undefined);
    else v.pause();
  }, [active, seen]);
  return (
    <div className="smart-video" ref={wrap}>
      <img src={poster} alt="" />
      {!bad && (
        <video
          ref={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          src={seen ? src : undefined}
          onError={() => setBad(true)}
        />
      )}
    </div>
  );
}

function Reel({
  items,
  dir,
  duration,
  play,
  onOpen,
  label,
}: {
  items: Project[];
  dir: "rtl" | "ltr";
  duration: string;
  play: boolean;
  onOpen: (p: Project) => void;
  label: string;
}) {
  const row = fillRow(items, 6);
  if (!row.length) return null;
  return (
    <div className={`reel-block ${dir}`}>
      <div className="reel-caption">
        <em>0{dir === "rtl" ? 1 : 2}</em>
        {label}
        <i className="arrow-run" />
      </div>
      <div className="reel-row">
        <div className="reel-track" style={{ ["--dur" as string]: duration }}>
          {[0, 1].map((copyIndex) => (
            <div className="reel-group" key={copyIndex} aria-hidden={copyIndex === 1}>
              {row.map((p, i) => (
                <button key={`${copyIndex}-${i}-${p.id}`} className="reel-card" onClick={() => onOpen(p)} type="button" tabIndex={copyIndex === 1 ? -1 : 0}>
                  <SmartVideo src={p.video} poster={p.poster} active={play} />
                  <span className="shade" />
                  <span className="play-dot" aria-hidden>
                    <svg width="10" height="10" viewBox="0 0 12 12">
                      <path d="M3 1.5v9l8-4.5-8-4.5z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="reel-meta">
                    <small>{p.model}</small>
                    <strong>{p.title}</strong>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AmbientVideo({ src, poster, active }: { src: string; poster: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) v.play().catch(() => undefined);
    else v.pause();
  }, [active]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" src={active ? src : undefined} />;
}

function HoverFilm({ src, poster }: { src: string; poster: string }) {
  const [on, setOn] = useState(false);
  return (
    <span className="smart-video" onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>
      {on ? <video src={src} poster={poster} muted loop playsInline autoPlay /> : <img src={poster} alt="" />}
    </span>
  );
}

function Stat({ item, run }: { item: Copy["stats"][number]; run: boolean }) {
  const n = useCount(item.value, run);
  return (
    <div className="stat-item">
      <div className="stat-value">
        {item.prefix}
        {n}
        {item.suffix}
      </div>
      <p className="stat-label">{item.label}</p>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("top");
  const [bar, setBar] = useState(false);
  const [progress, setProgress] = useState(0);
  const [book, setBook] = useState(false);
  const [legal, setLegal] = useState<keyof Copy["legalBodies"] | null>(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [reelsOn, setReelsOn] = useState(true);
  const [film, setFilm] = useState<Project | null>(null);
  const [promptId, setPromptId] = useState(prompts[0].id);
  const [toast, setToast] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    email: "",
    phone: "",
    category: "fashion",
    format: "9:16 Reel",
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const statsView = useInView<HTMLElement>("-10%");
  const reelView = useInView<HTMLDivElement>("120px");
  const gateView = useInView<HTMLDivElement>();

  const c = copy[lang];

  useEffect(() => {
    const stored = localStorage.getItem("ks-lang");
    if (stored === "hi" || stored === "en") setLang(stored);
    else if (navigator.language.toLowerCase().startsWith("hi")) setLang("hi");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setReelsOn(false);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    document.title = c.metaTitle;
    localStorage.setItem("ks-lang", lang);
    setForm((f) => ({ ...f, format: c.formats.includes(f.format) ? f.format : c.formats[0] }));
  }, [lang, c.metaTitle, c.formats]);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? scrolled / height : 0);
      setBar(scrolled > window.innerHeight * 0.7);
      const y = scrolled + 140;
      let current = "top";
      NAV_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lock = book || legal || film;
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [book, legal, film]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (film) setFilm(null);
      else if (book) setBook(false);
      else if (legal) setLegal(null);
      else setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [film, book, legal]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const reelPool = useMemo(() => projects.filter((p) => !p.heavy), []);
  const shown = filter === "all" ? reelPool : reelPool.filter((p) => p.category === filter);
  const rowB = useMemo(() => [...shown.slice(2), ...shown.slice(0, 2)].reverse(), [shown]);
  const featureCards = projects
    .filter((p) => p.featured && (filter === "all" || p.category === filter))
    .slice(0, 4);
  const prompt = prompts.find((p) => p.id === promptId) ?? prompts[0];
  const cliff = projects.find((p) => p.id === "cliff");
  const whyMedia = ["linea", "mare", "rain"].map((id) => projects.find((p) => p.id === id)?.poster ?? "");

  const showToast = (msg: string) => setToast(msg);

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    showToast(msg);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = c.required;
    if (!form.brand.trim()) next.brand = c.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = c.emailBad;
    if (!form.note.trim()) next.note = c.required;
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 650);
  };

  const brief = `${c.brand} — film brief
${c.fields.name}: ${form.name}
${c.fields.brand}: ${form.brand}
${c.fields.email}: ${form.email}
${c.fields.phone}: ${form.phone}
${c.fields.category}: ${c.categories[form.category as Category] ?? form.category}
${c.fields.format}: ${form.format}
${c.fields.note}: ${form.note}`;

  const cats = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <>
      <a className="skip" href="#projects">
        {c.work}
      </a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <header className={`sticky ${bar ? "is-on" : ""}`}>
        <span className="sticky-name">KS</span>
        <nav className="pill-links" aria-label="Section">
          {c.nav.map((item, i) => (
            <a key={item.href} href={item.href} className={active === NAV_IDS[i] ? "is-active" : ""}>
              {item.label}
            </a>
          ))}
        </nav>
        <button className="burger" aria-label={menu ? c.closeMenu : c.openMenu} aria-expanded={menu} onClick={() => setMenu((v) => !v)} type="button">
          <span />
          <span />
        </button>
        <Cta onClick={() => setBook(true)}>{c.bookShort}</Cta>
      </header>
      {menu && (
        <div className="mobile-menu">
          {c.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenu(false)}>
              {item.label}
            </a>
          ))}
          <a href="#prompts" onClick={() => setMenu(false)}>
            {c.promptKicker}
          </a>
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              setBook(true);
            }}
          >
            {c.book}
          </button>
        </div>
      )}

      <main>
        <div className="hero" id="top">
          <div className="hero-word" aria-hidden>
            CINEMA
          </div>
          <div className="hero-figure" aria-hidden>
            <img src="/images/director.jpg" alt="" />
          </div>
          <div className="hero-shade" />
          <div className="hero-grain" />
          <header className="nav">
            <nav className="pill" aria-label="Primary">
              {c.nav.map((item, i) => (
                <a key={item.href} href={item.href} className={active === NAV_IDS[i] ? "is-active" : ""}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="nav-actions">
              <div className="lang" role="group" aria-label="Language">
                <button className={`lang-btn ${lang === "en" ? "is-active" : ""}`} aria-label="English" aria-pressed={lang === "en"} onClick={() => setLang("en")} type="button">
                  <FlagUS />
                </button>
                <button className={`lang-btn ${lang === "hi" ? "is-active" : ""}`} aria-label="हिन्दी" aria-pressed={lang === "hi"} onClick={() => setLang("hi")} type="button">
                  <FlagIN />
                </button>
              </div>
              <button className="burger" aria-label={menu ? c.closeMenu : c.openMenu} aria-expanded={menu} onClick={() => setMenu((v) => !v)} type="button">
                <span />
                <span />
              </button>
            </div>
          </header>

          <section className="hero-left">
            <p className="eyebrow">
              {c.role} · {c.city}
            </p>
            <h1>{c.heroTitle}</h1>
            <p>{c.heroSub}</p>
            <p className="hero-note">{c.heroNote}</p>
            <div className="cta-row">
              <Cta onClick={() => setBook(true)}>{c.book}</Cta>
              <a className="cta cta-ghost" href="#projects">
                <span className="cta-label">{c.work}</span>
              </a>
            </div>
          </section>
          <section className="hero-right">
            <h2>{c.zeroTitle}</h2>
            <p>{c.zeroBody}</p>
            <span className="signoff">{c.signOff}</span>
          </section>
        </div>

        <section className="value" id="vantagens">
          <div className="value-inner">
            <div>
              <span className="tag">{c.valueTag}</span>
              <h2>
                {c.valueTitle.replace(c.valueAccent, "").trim()}
                {"\n"}
                <span className="grad">{c.valueAccent}</span>
              </h2>
              <div className="social">
                <div className="avatars">
                  {avatars.map((src) => (
                    <span key={src}>
                      <img src={src} alt={c.avatarAlt} />
                    </span>
                  ))}
                </div>
                <p>{c.valueSocial}</p>
              </div>
            </div>
            <div className="value-copy">
              <p className="lead">{c.valueLead}</p>
              <p className="muted">{c.valueMuted}</p>
              <Cta variant="dark" onClick={() => setBook(true)}>
                {c.valueCta}
              </Cta>
            </div>
          </div>
        </section>

        <div className="tape" aria-hidden>
          <div className="tape-track">
            {[0, 1].map((n) => (
              <div key={n}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={`${n}-${i}`}>
                    {lang === "hi" ? "फिल्म डायरेक्ट" : "Film directed"} <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="impact" id="work" aria-labelledby="impact-title">
          <h2 className="impact-title" id="impact-title">
            {c.impactLines.map((line) => (
              <span className="grad-light" key={line}>
                {line}
              </span>
            ))}
          </h2>
          <div className="impact-art">
            <img src="/images/slate-rock.jpg" alt="" />
          </div>
          <p className="impact-left">{c.impactLeft}</p>
          <div className="impact-right">
            <p>{c.impactRight}</p>
            <Cta variant="white" onClick={() => setBook(true)}>
              {c.book}
            </Cta>
          </div>
        </section>

        <section className="stats" id="resultados" ref={statsView.ref}>
          <div className="stats-box">
            <div className="stats-grid">
              {c.stats.map((item) => (
                <Stat key={item.label} item={item} run={statsView.on} />
              ))}
            </div>
          </div>
        </section>

        <div className="tools" aria-hidden>
          <div className="tools-track">
            {[0, 1].map((n) => (
              <div key={n} style={{ display: "flex" }}>
                {toolTape.map((name) => (
                  <span key={`${n}-${name}`}>
                    <b>✦</b>
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="projects" id="projects">
          <div className="projects-head">
            <h2>
              {c.projectsTitleA} <span className="grad-blue">{c.projectsTitleB}</span>
              <br />
              {c.projectsTitleC}
            </h2>
            <p className="projects-sub">
              <strong>{c.projectsSub}</strong>
            </p>
            <p className="projects-sub">
              <a href="#prompts">{c.promptTitleA} {c.promptTitleB}</a>
            </p>
          </div>
          <div className="filters" role="tablist" aria-label={c.all}>
            <button className={`chip ${filter === "all" ? "is-on" : ""}`} onClick={() => setFilter("all")} type="button">
              {c.all}
            </button>
            {cats.map((cat) => (
              <button key={cat} className={`chip ${filter === cat ? "is-on" : ""}`} onClick={() => setFilter(cat)} type="button">
                {c.categories[cat]}
              </button>
            ))}
          </div>

          {shown.length > 0 && <div className={`reel-stage ${reelsOn ? "" : "is-paused"}`} ref={reelView.ref}>
            <div className="reel-toolbar">
              <span>{c.reelHint}</span>
              <button type="button" onClick={() => setReelsOn((v) => !v)}>
                {reelsOn ? c.pauseReels : c.playReels}
              </button>
            </div>
            <Reel items={shown} dir="rtl" duration="46s" play={reelsOn && reelView.on} onOpen={setFilm} label={c.rowRtl} />
                <Reel items={rowB} dir="ltr" duration="58s" play={reelsOn && reelView.on} onOpen={setFilm} label={c.rowLtr} />
          </div>}

          {featureCards.length > 0 && <div className="project-grid-wrap">
            <div className="project-grid">
              {featureCards.map((p) => (
                <article className="project-card" key={p.id}>
                  <button className="project-media" type="button" onClick={() => setFilm(p)} aria-label={`${c.watch} ${p.title}`}>
                    <HoverFilm src={p.video} poster={p.poster} />
                  </button>
                  <div className="project-foot">
                    <div>
                      <h3>{p.title}</h3>
                      <span>
                        {c.categories[p.category]} · {p.year}
                      </span>
                    </div>
                    <div className="project-actions">
                      <button className="view-btn" type="button" aria-label={c.watch} onClick={() => setFilm(p)}>
                        <Arrow />
                      </button>
                      <button className="pill-btn" type="button" onClick={() => setFilm(p)}>
                        {c.portfolio}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>}
        </section>

        <section className="process" id="process">
          <div className="process-inner">
            <h2>
              {c.processTitleA}
              <br />
              <span className="grad">{c.processTitleB}</span>
            </h2>
            <ol className="steps">
              {c.steps.map((step, i) => (
                <li className="step" key={step.t}>
                  <span className="step-num">{i + 1}</span>
                  <h3>{step.t}</h3>
                  <p>{step.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="why" id="why">
          <h2>
            {c.whyTitleA}
            <br />
            {c.whyTitleB}
            <br />
            <span className="grad-light">{c.whyTitleC}</span>
          </h2>
          <div className="why-grid">
            {c.why.map((card, i) => (
              <article className="why-card" key={card.t}>
                {whyMedia[i] && <img src={whyMedia[i]} alt="" />}
                <h3>{card.t}</h3>
                <p>{card.d}</p>
              </article>
            ))}
          </div>
          <div className="why-cta">
            <Cta onClick={() => setBook(true)}>{c.whyCta}</Cta>
          </div>
        </section>

        <section className="gate" id="plataforma">
          <h2>
            {c.gateTitleA}
            <br />
            <span className="grad-blue">{c.gateTitleB}</span>
          </h2>
          <p className="gate-sub">{c.gateSub}</p>
          <div className="gate-panel" ref={gateView.ref}>
            {cliff && <AmbientVideo src={cliff.video} poster={cliff.poster} active={gateView.on} />}
            <div className="veil" />
            <div className="gate-copy">
              <h3>{c.gatePanelTitle}</h3>
              <p>{c.gatePanelSub}</p>
            </div>
          </div>
          <div className="gate-features">
            {c.gates.map((g) => (
              <article key={g.t}>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="prompt" id="prompts">
          <div className="prompt-inner">
            <div className="kicker">{c.promptKicker}</div>
            <h2>
              {c.promptTitleA}
              <br />
              <span className="grad">{c.promptTitleB}</span>
            </h2>
            <p className="prompt-lead">{c.promptSub}</p>
            <div className="prompt-tabs" role="tablist">
              {prompts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chip ${promptId === item.id ? "is-on" : ""}`}
                  onClick={() => setPromptId(item.id)}
                >
                  {item.title[lang]}
                </button>
              ))}
            </div>
            <article className="prompt-card">
              <div>
                <div className="kicker">{c.promptLabel}</div>
                <h3>{prompt.title[lang]}</h3>
                <p className="note">{prompt.note[lang]}</p>
                <div className="settings">
                  <span>{prompt.model}</span>
                  <span>{prompt.lens}</span>
                  <span>{prompt.light}</span>
                  <span>{prompt.grade}</span>
                </div>
                <button className="copy-btn" type="button" onClick={() => copyText(`${prompt.model}\n${prompt.lens} · ${prompt.light} · ${prompt.grade}\n\n${prompt.text}`, c.copied)}>
                  {c.copy}
                </button>
              </div>
              <pre className="prompt-pre">{prompt.text}</pre>
            </article>
          </div>
        </section>

        <section className="hand" id="goal">
          <div className="hand-copy">
            <h2>
              {c.goalTitleA}
              <br />
              <span className="grad-light">{c.goalTitleB}</span>
            </h2>
            <p>{c.goalBody}</p>
          </div>
          <div className="hand-art">
            <img src="/images/hand-mark.jpg" alt="" />
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="faq-card">
            <h2>{c.faqTitle}</h2>
            <p className="faq-sub">
              {c.faqSub}{" "}
              <button type="button" onClick={() => setBook(true)}>
                {c.faqLink}
              </button>
            </p>
            <div className="faq-list">
              {c.faqs.map((item, i) => (
                <article key={item.q} className={`faq-row ${openFaq === i ? "is-open" : ""}`}>
                  <button className="faq-q" type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    <span>{item.q}</span>
                    <span className="faq-toggle" aria-hidden>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a">
                    <p>{item.a}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-top">
          <div>
            <div className="mark-row">
              <Mark />
              <div>
                <strong>{c.brand}</strong>
                <em>{c.role}</em>
              </div>
            </div>
            <p className="line">{c.footerLine}</p>
          </div>
          <div>
            <h3>{c.footerNav}</h3>
            <nav>
              {c.nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3>{c.footerSections}</h3>
            <nav>
              {c.sections.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3>{c.footerLegal}</h3>
            <nav>
              {c.legal.map((item) => (
                <button key={item.id} type="button" onClick={() => setLegal(item.id as keyof Copy["legalBodies"])}>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{c.rights}</p>
          <div className="footer-actions">
            <button className="insta" type="button" onClick={() => copyText(c.handle, c.copied)}>
              <span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </span>
              {c.handle}
            </button>
            <a className="top-btn" href="#top" aria-label={c.top}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 14l6-6 6 6" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      <button className="float-book" type="button" aria-label={c.book} onClick={() => setBook(true)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.28.64-.41 1.02-.41.12 0 .23 0 .33.01.3.01.44-.02.68.52.24.58.83 2 .9 2.15.08.14.12.31.02.5-.1.2-.14.31-.28.48-.14.16-.3.36-.42.48-.14.14-.28.29-.12.55.16.27.7 1.16 1.51 1.88 1.04.92 1.9 1.21 2.17 1.35.27.14.43.12.59-.07.16-.2.68-.79.86-1.06.18-.27.36-.22.6-.13.24.08 1.54.73 1.8.86.27.14.44.2.5.31.07.12.07.67-.17 1.35z" />
        </svg>
      </button>

      {book && (
        <div className="overlay" onClick={() => setBook(false)} role="presentation">
          <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="book-title" onClick={(e) => e.stopPropagation()}>
            <button className="x" type="button" aria-label={c.close} onClick={() => setBook(false)}>
              ×
            </button>
            {sent ? (
              <div className="success">
                <div className="check" aria-hidden>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M5 12.5 10 17l9-10" />
                  </svg>
                </div>
                <h2>{c.successTitle}</h2>
                <p>{c.successBody}</p>
                <div className="cta-row" style={{ justifyContent: "center", marginTop: 18 }}>
                  <button className="copy-btn" type="button" onClick={() => copyText(brief, c.copied)}>
                    {c.copyBrief}
                  </button>
                  <button
                    className="pill-btn"
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", brand: "", email: "", phone: "", category: "fashion", format: c.formats[0], note: "" });
                    }}
                  >
                    {c.another}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 id="book-title">{c.bookTitle}</h2>
                <p className="lead">{c.bookLead}</p>
                <form className="form" onSubmit={submit} noValidate>
                  <div className="form-row">
                    <label>
                      {c.fields.name}
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={c.placeholders.name} />
                      {errors.name && <span className="err">{errors.name}</span>}
                    </label>
                    <label>
                      {c.fields.brand}
                      <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder={c.placeholders.brand} />
                      {errors.brand && <span className="err">{errors.brand}</span>}
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      {c.fields.email}
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={c.placeholders.email} />
                      {errors.email && <span className="err">{errors.email}</span>}
                    </label>
                    <label>
                      {c.fields.phone}
                      <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder={c.placeholders.phone} />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>
                      {c.fields.category}
                      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        {(Object.keys(c.categories) as Category[]).map((key) => (
                          <option key={key} value={key}>
                            {c.categories[key]}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      {c.fields.format}
                      <select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })}>
                        {c.formats.map((f) => (
                          <option key={f}>{f}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <label>
                    {c.fields.note}
                    <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder={c.placeholders.note} />
                    {errors.note && <span className="err">{errors.note}</span>}
                  </label>
                  <button className="copy-btn" type="submit" disabled={sending}>
                    {sending ? c.sending : c.send}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {legal && (
        <div className="overlay" onClick={() => setLegal(null)} role="presentation">
          <div className="legal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="x" type="button" aria-label={c.close} onClick={() => setLegal(null)}>
              ×
            </button>
            <h2>{c.legal.find((item) => item.id === legal)?.label}</h2>
            <p>{c.legalBodies[legal]}</p>
          </div>
        </div>
      )}

      {film && (
        <div className="overlay" onClick={() => setFilm(null)} role="presentation">
          <div className={`light ${film.orientation === "landscape" ? "land" : ""}`} role="dialog" aria-modal="true" aria-label={film.title} onClick={(e) => e.stopPropagation()}>
            <button className="x" type="button" aria-label={c.close} onClick={() => setFilm(null)}>
              ×
            </button>
            <video key={film.id} src={film.video} poster={film.poster} controls autoPlay muted playsInline />
            <div className="light-copy">
              <div className="cat">{c.categories[film.category]}</div>
              <h2>{film.title}</h2>
              <p>{film.blurb[lang]}</p>
              <div className="meta-row">
                <span>
                  {c.model}: {film.model}
                </span>
                <span>
                  {c.format}: {film.format}
                </span>
                <span>
                  {c.length}: {film.duration}
                </span>
                <span>
                  {c.year}: {film.year}
                </span>
              </div>
              <Cta
                onClick={() => {
                  setFilm(null);
                  setForm((f) => ({ ...f, category: film.category, note: film.title }));
                  setBook(true);
                }}
              >
                {c.lightboxBook}
              </Cta>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
