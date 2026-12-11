import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  avatars,
  copy,
  fillRow,
  projects,
  toolTape,
  type Category,
  type Copy,
  type Lang,
  type Project,
} from "./content";

const NAV_IDS = ["top", "projects", "process", "why"];

function useInView<T extends Element>(rootMargin = "0px", threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin, threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold]);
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

function Mark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <defs>
        <linearGradient id="cb-bg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0e1b38" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
        <linearGradient id="cb-accent" x1="12" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9ad8ff" />
          <stop offset="55%" stopColor="#2a9be2" />
          <stop offset="100%" stopColor="#0b4da8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#cb-bg)" />
      <rect x="0.75" y="0.75" width="46.5" height="46.5" rx="13.25" stroke="rgba(143,194,255,0.28)" strokeWidth="1.5" />
      <path d="M12 16.5V12h4.5M31.5 12H36v4.5M12 31.5V36h4.5M31.5 36H36v-4.5" stroke="rgba(143,194,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29.8 18.6a8.2 8.2 0 1 0 0 10.8" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M23.2 20.6v6.8l5.8-3.4-5.8-3.4z" fill="url(#cb-accent)" />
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

function Reel({
  items,
  dir,
  duration,
  onOpen,
  label,
}: {
  items: Project[];
  dir: "rtl" | "ltr";
  duration: string;
  onOpen: (p: Project) => void;
  label: string;
}) {
  const row = fillRow(items, 6);
  if (!row.length) return null;
  return (
    <div className={`reel-block ${dir}`}>
      <div className="reel-caption">
        {label}
        <i className="arrow-run" />
      </div>
      <div className="reel-row">
        <div className="reel-track" style={{ ["--dur" as string]: duration }}>
          {[0, 1].map((copyIndex) => (
            <div className="reel-group" key={copyIndex} aria-hidden={copyIndex === 1}>
              {row.map((p, i) => (
                <button key={`${copyIndex}-${i}-${p.id}`} className="reel-card" onClick={() => onOpen(p)} type="button" tabIndex={copyIndex === 1 ? -1 : 0}>
                  <div className="smart-video">
                    <img src={p.poster} alt="" decoding="async" />
                  </div>
                  <span className="shade" />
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
  const { ref: wrapRef, on } = useInView<HTMLSpanElement>("220px", 0.05);
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (on) {
      v.play().catch(() => undefined);
    } else {
      v.pause();
    }
  }, [on]);

  return (
    <span className="smart-video" ref={wrapRef}>
      <img src={poster} alt="" decoding="async" />
      <video
        ref={ref}
        className={`is-hover-film ${ready ? "is-on" : ""}`}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlaying={() => setReady(true)}
        onCanPlay={() => {
          if (on) ref.current?.play().catch(() => undefined);
        }}
      />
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
  const progressRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const [book, setBook] = useState(false);
  const [legal, setLegal] = useState<keyof Copy["legalBodies"] | null>(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [reelsOn, setReelsOn] = useState(true);
  const [film, setFilm] = useState<Project | null>(null);
  const [toast, setToast] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    email: "",
    phone: "",
    category: "product",
    format: "9:16 Reel",
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const statsView = useInView<HTMLElement>("-10%");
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
    let raf = 0;
    const update = () => {
      raf = 0;
      const scrolled = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        const ratio = height > 0 ? Math.min(1, Math.max(0, scrolled / height)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      const nextBar = scrolled > window.innerHeight * 0.7;
      setBar((prev) => (prev === nextBar ? prev : nextBar));
      const y = scrolled + 140;
      let current = "top";
      NAV_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      setActive((prev) => (prev === current ? prev : current));
      const stepsEl = stepsRef.current;
      if (stepsEl) {
        const rect = stepsEl.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const raw = (vh * 0.86 - rect.top) / Math.max(1, rect.height * 0.72 + vh * 0.34);
        const p = Math.min(1, Math.max(0, raw));
        const seg = (start: number, end: number) => Math.min(1, Math.max(0, (p - start) / (end - start)));
        stepsEl.style.setProperty("--seg1", seg(0.06, 0.25).toFixed(3));
        stepsEl.style.setProperty("--seg2", seg(0.25, 0.43).toFixed(3));
        stepsEl.style.setProperty("--seg3", seg(0.43, 0.58).toFixed(3));
        stepsEl.style.setProperty("--seg4", seg(0.58, 0.76).toFixed(3));
        stepsEl.style.setProperty("--seg5", seg(0.76, 0.94).toFixed(3));
        const thresholds = [0.02, 0.2, 0.38, 0.54, 0.72, 0.88];
        let activeIdx = -1;
        const children = stepsEl.children;
        for (let i = 0; i < children.length; i++) {
          const lit = p >= (thresholds[i] ?? 1);
          children[i].classList.toggle("is-lit", lit);
          if (lit) activeIdx = i;
        }
        for (let i = 0; i < children.length; i++) {
          children[i].classList.toggle("is-current", i === activeIdx && p < 1);
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
  const rowB = useMemo(() => [...reelPool.slice(2), ...reelPool.slice(0, 2)].reverse(), [reelPool]);
  const featureCards = projects.filter((p) => p.featured).slice(0, 2);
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

  return (
    <>
      <a className="skip" href="#projects">
        {c.work}
      </a>
      <div className="progress" ref={progressRef} style={{ transform: "scaleX(0)" }} />

      <header className={`sticky ${bar ? "is-on" : ""}`}>
        <span className="sticky-name">Cosmotbuild</span>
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
            <img src="/assets/aistudio/Max_a_convert_it_16_9_rati_109be3ad.png" alt="" />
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
              <button className="burger" aria-label={menu ? c.closeMenu : c.openMenu} aria-expanded={menu} onClick={() => setMenu((v) => !v)} type="button">
                <span />
                <span />
              </button>
            </div>
          </header>

          <section className="hero-left">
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
          </div>

          {reelPool.length > 0 && <div className={`reel-stage ${reelsOn ? "" : "is-paused"}`}>
            <Reel items={reelPool} dir="rtl" duration="46s" onOpen={setFilm} label={c.rowRtl} />
            <Reel items={rowB} dir="ltr" duration="58s" onOpen={setFilm} label={c.rowLtr} />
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
            <ol className="steps" ref={stepsRef}>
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
          <div className="footer-brand">
            <div className="mark-row">
              <Mark />
              <div>
                <strong>{c.brand}</strong>
                <em>{c.role}</em>
              </div>
            </div>
            <p className="line">{c.footerLine}</p>
            <div className="footer-cta">
              <Cta variant="dark" onClick={() => setBook(true)}>
                {c.book}
              </Cta>
            </div>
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
            <a
              className="insta"
              href="https://www.instagram.com/cosmot.build?bqrl=MXg2c21iMHY3dTB2Zg=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.insta} ${c.handle}`}
            >
              <span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </span>
              {c.handle}
            </a>
            <a className="top-btn" href="#top" aria-label={c.top}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 14l6-6 6 6" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      <a
        className="float-book"
        href="https://wa.me/message/ZM3TRAQ47O3UI1"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={c.book}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.28.64-.41 1.02-.41.12 0 .23 0 .33.01.3.01.44-.02.68.52.24.58.83 2 .9 2.15.08.14.12.31.02.5-.1.2-.14.31-.28.48-.14.16-.3.36-.42.48-.14.14-.28.29-.12.55.16.27.7 1.16 1.51 1.88 1.04.92 1.9 1.21 2.17 1.35.27.14.43.12.59-.07.16-.2.68-.79.86-1.06.18-.27.36-.22.6-.13.24.08 1.54.73 1.8.86.27.14.44.2.5.31.07.12.07.67-.17 1.35z" />
        </svg>
      </a>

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
                      setForm({ name: "", brand: "", email: "", phone: "", category: "product", format: c.formats[0], note: "" });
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
            <video
              key={film.id}
              src={film.video}
              poster={film.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onCanPlay={(e) => {
                e.currentTarget.play().catch(() => undefined);
              }}
            />
            <div className="light-copy">
              <h2>{film.title}</h2>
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
