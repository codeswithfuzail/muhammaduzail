"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { memo, useEffect, useRef, useState } from "react";
import BrandLogo from "./brand-logo";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Journey", "journey"],
  ["Education", "education"],
  ["Experience", "experience"],
  ["Future", "future"],
  ["Contact", "contact"],
];

const skills = [
  { group: "Frontend", icon: "globe", items: ["HTML", "CSS", "JavaScript", "Bootstrap", "React.js", "Next.js", "Tailwind CSS", "TypeScript", "Material UI"] },
  { group: "Backend", icon: "arrow", items: ["Node.js", "Express.js"] },
  { group: "Databases", icon: "sparkle", items: ["MongoDB", "Firebase", "Supabase"] },
  { group: "Mobile Development", icon: "phone", items: ["React Native"] },
  { group: "Programming", icon: "code", items: ["Python"] },
  { group: "Tools", icon: "tools", items: ["Git", "GitHub", "Postman", "Thunder Client"] },
  { group: "Other", icon: "sparkle", items: ["Responsive Design", "UI/UX", "API Integration", "AI Integration"] },
];

const projects = [
  {
    name: "HCM Lite",
    number: "01",
    description: "A people-operations workspace with an at-a-glance view of attendance, time off, and payroll.",
    image: "/images/scm-lite.png",
    imageAlt: "HCM Lite application preview",
    href: "https://frontend-ys5b.vercel.app",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
  },
];

const learningJourneyTools = ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "Material UI", "React", "APIs", "Node.js", "Express.js", "Firebase", "Supabase", "MongoDB", "Redis"];

function Icon({ name, size = 18, strokeWidth = 1.8 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    arrow: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    down: <><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></>,
    play: <><circle cx="12" cy="12" r="10" /><path d="m10 8 6 4-6 4V8Z" fill="currentColor" stroke="none" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" /></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7m0-10v.01M12 17v-7h3a3 3 0 0 1 3 3v4m-6 0v-4a3 3 0 0 1 3-3" /></>,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></>,
    tools: <><path d="m14.7 6.3 3-3a6 6 0 0 1-7.9 7.9L5 16a2.1 2.1 0 1 0 3 3l4.8-4.8a6 6 0 0 0 7.9-7.9l-3 3-3-3Z" /><path d="m5 5 4 4" /></>,
  };

  return <svg {...common}>{paths[name] || paths.sparkle}</svg>;
}

function Reveal({ children, className = "", delay = 0, id, direction = "up" }) {
  const reduceMotion = useReducedMotion();
  const hiddenState = direction === "left"
    ? { opacity: 0, x: -16 }
    : direction === "right"
      ? { opacity: 0, x: 16 }
      : { opacity: 0, y: 12 };

  return (
    <motion.div
      id={id}
      className={className}
      initial={reduceMotion ? false : hiddenState}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const typingPhrase = "My name is Muhammad Fuzail";

function TypingPhrase() {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState(typingPhrase);

  useEffect(() => {
    if (reduceMotion) return undefined;

    let characterIndex = typingPhrase.length;
    let deleting = true;
    let pauseTicks = 0;
    let interval;
    const startTimer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        if (deleting && characterIndex > 0) {
          characterIndex -= 1;
          setText(typingPhrase.slice(0, characterIndex));
        } else if (deleting) {
          deleting = false;
          pauseTicks = 0;
        } else if (characterIndex < typingPhrase.length) {
          characterIndex += 1;
          setText(typingPhrase.slice(0, characterIndex));
        } else {
          pauseTicks += 1;
          if (pauseTicks >= 18) deleting = true;
        }
      }, 85);
    }, 900);

    return () => {
      window.clearTimeout(startTimer);
      if (interval) window.clearInterval(interval);
    };
  }, [reduceMotion]);

  return <span className="typing-phrase" aria-label={typingPhrase}>{text}<span className="typing-caret" aria-hidden="true" /></span>;
}

const DRAFT_KEY = "muhammad-fuzail-contact-draft-v1";
const DRAFT_TTL_MS = 60 * 60 * 1000;

const ContactForm = memo(function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    const restoreTimer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
        if (saved && saved.expiresAt > Date.now()) {
          setForm((current) => ({ ...current, ...saved.values, website: "" }));
        } else {
          sessionStorage.removeItem(DRAFT_KEY);
        }
      } catch {
        try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* Storage may be disabled. */ }
      }

    }, 0);
    return () => window.clearTimeout(restoreTimer);
  }, []);

  useEffect(() => {
    if (!cooldown) return undefined;
    const timer = window.setInterval(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  function updateField(event) {
    const { name, value } = event.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (name === "website") return;
    try {
      const values = { name: next.name, email: next.email, subject: next.subject, message: next.message };
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ values, expiresAt: Date.now() + DRAFT_TTL_MS }));
    } catch {
      // The form remains usable when session storage is unavailable.
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || cooldown) return;

    setIsSubmitting(true);
    setFormMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        setFormMessage(result?.error || "We couldn’t submit your message. Please try again.");
        if (response.status === 429) setCooldown(45);
        return;
      }

      try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* Storage may be disabled. */ }
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setFormMessage(result?.message || "Thank you! Your message has been submitted successfully.");
      setCooldown(45);
    } catch {
      setFormMessage("We couldn’t reach the contact service. Your draft is still saved in this tab.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Reveal className="contact-form-card" delay={0.12} direction="right">
      <div className="form-heading"><div><p className="eyebrow">SEND A NOTE</p><h3>Tell me about it.</h3></div><span className="form-sparkle"><Icon name="sparkle" size={20} /></span></div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" value={form.name} onChange={updateField} type="text" maxLength="100" autoComplete="name" required /></div>
        <div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" value={form.email} onChange={updateField} type="email" maxLength="254" autoComplete="email" required /></div>
        <div className="form-field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" value={form.subject} onChange={updateField} type="text" maxLength="180" required /></div>
        <div className="form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" value={form.message} onChange={updateField} rows="4" maxLength="5000" required /></div>
        <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" value={form.website} onChange={updateField} tabIndex="-1" autoComplete="off" /></div>
        <div className="form-submit-row"><p>Your message is sent directly to my database.</p><button className="button button-primary form-submit" type="submit" disabled={isSubmitting || cooldown > 0}>{isSubmitting ? "Submitting…" : cooldown ? `Wait ${cooldown}s` : "Send message"} <Icon name="arrow" size={15} /></button></div>
        <p className="form-status" aria-live="polite">{formMessage}</p>
      </form>
    </Reveal>
  );
});

export default function Portfolio() {
  const customCursorRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setIsLoading(false), reduceMotion ? 250 : 650);
    return () => window.clearTimeout(loadingTimer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (visibleSection) setActiveSection(visibleSection.target.id);
    }, { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    links.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cursor = customCursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    function moveCursor(event) {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.classList.add("is-visible");
    }
    function hideCursor() {
      cursor.classList.remove("is-visible");
    }

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("blur", hideCursor);
    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("blur", hideCursor);
    };
  }, []);

  useEffect(() => {
    if (!videoOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function closeOnEscape(event) {
      if (event.key === "Escape") setVideoOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [videoOpen]);

  return (
    <div className="site-shell">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="brand-loading-screen"
            role="status"
            aria-label="Loading portfolio"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
          >
            <div className="loader-scenery" aria-hidden="true"><i /><i /><i /><span /></div>
            <div className="loading-emblem">
              <span className="loading-ring" aria-hidden="true" />
              <BrandLogo className="loading-logo" sizes="90px" priority />
            </div>
            <div className="loading-wordmark"><BrandLogo className="loading-wordmark-logo" sizes="27px" /><span>MUHAMMAD FUZAIL</span></div>
            <span className="loading-label">Loading...</span>
            <span className="loading-progress" aria-hidden="true"><i /></span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="ambient-background" aria-hidden="true"><span className="ambient-blob ambient-blob-one" /><span className="ambient-blob ambient-blob-two" /><span className="ambient-blob ambient-blob-three" /><span className="ambient-shimmer" /></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" aria-label="Muhammad Fuzail home">
            <BrandLogo sizes="54px" priority />
            <span className="brand-name">Muhammad Fuzail</span>
          </a>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {links.map(([label, id]) => (
              <a className={activeSection === id ? "is-active" : ""} href={`#${id}`} key={id} onClick={() => setMenuOpen(false)} aria-current={activeSection === id ? "location" : undefined}>{label}</a>
            ))}
            <a className="nav-resume" href="/resume/Muhammad-Fuzail-Resume.pdf" download aria-label="Download Muhammad Fuzail’s resume" onClick={() => setMenuOpen(false)}>Download resume <Icon name="down" size={14} /></a>
            <a className="nav-mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <Icon name="arrow" size={15} /></a>
          </nav>
          <div className="nav-actions">
            <a className="nav-contact" href="#contact">Let’s talk <Icon name="arrow" size={15} /></a>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
              <Icon name={menuOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <span className="availability-dot" /> Learning, building, and ready for what’s next
            </motion.div>
            <motion.p className="eyebrow hero-eyebrow" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 }}>HELLO, I AM</motion.p>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }}>
              Muhammad<br /><span className="text-gradient">Fuzail.</span>
            </motion.h1>
            <motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }}>
              I’m learning full-stack web development at Saylani Mass IT Training and building practical projects as I grow.
            </motion.p>
            <p className="hero-focus"><TypingPhrase /></p>
            <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.28 }}>
              <a className="button button-primary" href="#contact">Get in touch <Icon name="arrow" size={16} /></a>
              <a className="button button-secondary" href="https://github.com/codeswithfuzail" target="_blank" rel="noreferrer"><Icon name="github" size={15} />GitHub</a>
            </motion.div>
            <div className="hero-footnote"><span className="hero-line" /> Learning through projects <span className="footnote-divider">·</span> Focused on the web</div>
          </div>

          <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.94, rotateY: -8 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="hero-profile-card">
            <div className="profile-topline"><span className="tiny-window-dots"><i /><i /><i /></span><span>fuzail.png</span><span className="profile-card-menu">···</span></div>
              <div className="profile-image-wrap">
                <Image src="/images/fuzail.png" alt="Portrait of Muhammad Fuzail" fill priority sizes="(max-width: 760px) 58vw, 310px" className="profile-image" />
                <div className="profile-badge"><span className="availability-dot" /> Learning by building</div>
              </div>
              <div className="profile-caption"><div><span className="caption-label">CURRENT FOCUS</span><strong>Full-stack web development</strong></div><span className="caption-sparkle"><Icon name="sparkle" size={19} /></span></div>
            </div>
            <button className="hero-video-teaser" type="button" onClick={() => setVideoOpen(true)}><span className="hero-video-play"><Icon name="play" size={14} /></span><span><small>A QUICK HELLO</small>Play introduction</span><Icon name="arrow" size={14} /></button>
            <div className="floating-chip chip-code"><span className="code-bracket">&lt;/&gt;</span><span>Learning by doing<br /><b>one project at a time</b></span></div>
            <div className="floating-chip chip-stack"><span className="stack-icon"><Icon name="sparkle" size={16} /></span><span>Curiosity<br /><b>meets practice</b></span></div>
            <div className="hero-orbit-label">LEARN <span>×</span> BUILD</div>
          </motion.div>
          <div className="hero-socials" aria-label="Social profiles"><a href="https://github.com/codeswithfuzail" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Icon name="github" size={17} /><span>GitHub</span></a><a href="https://www.linkedin.com/in/muhammad-fuzail-73221a439/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" size={17} /><span>LinkedIn</span></a></div>
          <a className="scroll-cue" href="#about"><span className="scroll-cue-line" /> Scroll to explore <Icon name="down" size={14} /></a>
        </section>

        <section className="about-section section-wrap section-pad" id="about">
          <Reveal className="section-heading"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Learning with purpose.<br /><span className="muted-heading">Building with care.</span></h2></Reveal>
          <div className="about-grid">
            <Reveal className="about-copy" delay={0.08} direction="left">
              <div className="video-card about-video-card">
                <div className="video-art"><Image src="/images/fuzail.png" alt="Portrait of Muhammad Fuzail beside his introduction video" fill sizes="(max-width: 760px) 90vw, 36vw" className="video-thumbnail" /><div className="video-grid-lines" /><button className="video-play" type="button" onClick={() => setVideoOpen(true)} aria-label="Play Muhammad Fuzail’s introduction video"><Icon name="play" size={22} /></button><span className="video-duration">PERSONAL INTRODUCTION</span></div>
                <div className="video-copy"><p className="eyebrow">A QUICK HELLO</p><h3>Meet Muhammad Fuzail.</h3><p>Watch my introduction and hear a little about what I’m learning and building.</p><button type="button" className="text-link video-open-button" onClick={() => setVideoOpen(true)}>Play introduction <Icon name="arrow" size={15} /></button></div>
              </div>
              <p className="about-lead">I’m growing my web development skills through focused learning and hands-on projects.</p>
              <p>I enjoy turning an idea into a clear, usable interface, then learning from the work it takes to make it function. I value steady practice, thoughtful design, and code I can understand and improve.</p>
            </Reveal>
            <Reveal className="about-aside" delay={0.16} direction="right">
              <div className="about-note-card"><div className="note-icon"><Icon name="sparkle" size={19} /></div><p>I’m studying Intermediate Pre-Engineering while continuing my full-stack web development learning journey through Saylani Mass IT Training.</p><span>EDUCATION & LEARNING</span></div>
              <div className="about-detail-card"><span className="caption-label">WHAT I’M WORKING TOWARD</span><p>Building a strong technical foundation, completing useful personal projects, and preparing for future opportunities in web development.</p><a className="text-link" href="#journey">Explore my learning journey <Icon name="arrow" size={15} /></a></div>
            </Reveal>
          </div>
        </section>

        <section className="skills-section section-wrap section-pad" id="skills">
          <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">WHAT I’VE BEEN LEARNING</p><h2>My <span className="text-gradient">toolkit.</span></h2></div><p className="section-intro">Technologies and practices I’ve explored through lessons and hands-on work. This list reflects learning, not expert-level claims.</p></Reveal>
          <div className="skill-grid">
            {skills.map((skill, index) => (
              <Reveal className="skill-card" key={skill.group} delay={index * 0.08} direction={index % 2 === 0 ? "left" : "right"}>
                <div className={`skill-icon skill-icon-${index % 2}`}><Icon name={skill.icon} size={19} /></div>
                <h3>{skill.group}</h3>
                <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="projects-section section-wrap section-pad" id="projects">
          <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">PERSONAL PROJECT</p><h2>Selected <span className="text-gradient">work.</span></h2></div><p className="section-intro">A completed project built to practice solving practical product problems and connecting a full-stack application.</p></Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal className="project-card" key={project.name} delay={index * 0.1} direction={index % 2 === 0 ? "left" : "right"}>
                <div className={`project-art project-art-${index}`}>
                  <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 720px) 90vw, 45vw" className="project-image" />
                  <span className="project-number">COMPLETED PROJECT</span>
                </div>
                <div className="project-content"><div className="project-title-row"><h3>{project.name}</h3><a className="project-demo" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo in a new tab`}>Live Demo <Icon name="arrow" size={15} /></a></div>
                  <p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="journey-section section-wrap section-pad" id="journey">
          <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">FULL STACK WEB DEVELOPMENT</p><h2>My learning <span className="text-gradient">journey.</span></h2></div><p className="section-intro">One learning journey for my full-stack course. I can add separate journey cards as I learn more.</p></Reveal>
          <div className="journey-stage-grid journey-single-grid">
            <Reveal className="journey-stage journey-fullstack">
              <div className="journey-fullstack-heading">
                <div><span className="journey-stage-number">01 · SAYLANI MASS IT TRAINING</span><h3>Full Stack Web Developer</h3><p>Course completed through coursework and practical learning.</p></div>
                <span className="journey-stage-check"><Icon name="check" size={13} /></span>
              </div>
              <div className="journey-tool-list" aria-label="Technologies covered in the learning journey">
                {learningJourneyTools.map((tool) => <span className="journey-tool" key={tool}>{tool}</span>)}
              </div>
              <span className="journey-stage-status">Course completed</span>
            </Reveal>
          </div>
          <p className="journey-note">Future learning journeys can be added as separate cards.</p>
        </section>

        <section className="education-section section-wrap section-pad" id="education">
          <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">STUDY & PERSONAL LEARNING</p><h2>Education & <span className="text-gradient">achievements.</span></h2></div><p className="section-intro">A few milestones from school, religious study, and technical training.</p></Reveal>
          <div className="education-grid">
            <Reveal className="education-card" direction="left"><span className="education-kicker">2026 · COMPLETED</span><h3>Class 10</h3><p>Grade A · Sindh Board</p><p>Central Model Secondary School</p></Reveal>
            <Reveal className="education-card" delay={0.06}><span className="education-kicker">IN PROGRESS</span><h3>Intermediate Pre-Engineering · Class 11</h3><p>Government PCHS College</p></Reveal>
            <Reveal className="education-card" delay={0.12} direction="right"><span className="education-kicker">ADDITIONAL LEARNING</span><h3>Hifz-e-Quran</h3><p>Completed in 2023 · Dawat-e-Islami</p><p>Madrasah Khazain-ul-Irfan</p></Reveal>
            <Reveal className="education-card" delay={0.18} direction="left"><span className="education-kicker">2026 · COMPLETED</span><h3>First Year Alim Course</h3><p>Noor-e-Ghaus-e-Azam Academy</p></Reveal>
            <Reveal className="education-card education-card-wide" delay={0.24} direction="right"><span className="education-kicker">TECHNICAL TRAINING</span><h3>Full Stack Web Development Course</h3><p>Completed through Saylani Mass IT Training.</p></Reveal>
          </div>
        </section>

        <section className="experience-section section-wrap section-pad" id="experience">
          <Reveal className="experience-panel"><div><p className="eyebrow">PROFESSIONAL JOURNEY</p><h2>At the beginning,<br /><span className="text-gradient">building with intention.</span></h2></div><div className="experience-copy"><p className="experience-lead">Although I am at the beginning of my professional journey, I am committed to delivering quality work, learning continuously, and giving my best to every opportunity.</p><p>I don’t have professional work experience yet. My practical experience comes from personal development projects, technical learning, and the problem-solving involved in building and improving them.</p><a className="text-link" href="#projects">See my personal project <Icon name="arrow" size={15} /></a></div></Reveal>
        </section>

        <section className="future-section section-wrap section-pad" id="future">
          <Reveal className="section-heading section-heading-row"><div><p className="eyebrow">WHAT I’D LIKE TO EXPLORE</p><h2>Future <span className="text-gradient">learning.</span></h2></div><p className="section-intro">A roadmap of topics I hope to study next. These are learning goals, not current specialties.</p></Reveal>
          <div className="future-grid">
            {["Agentic AI", "Data Science", "Advanced Python & AI Development", "Multi-Agent Systems"].map((goal, index) => (
              <Reveal className="future-card" key={goal} delay={index * 0.06}>
                <span className="future-card-number">0{index + 1}</span><span className="future-card-icon"><Icon name={index % 2 ? "code" : "sparkle"} size={18} /></span><h3>{goal}</h3><span className="future-card-status">Future learning goal</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap section-pad" id="contact">
          <Reveal className="contact-heading" direction="left">
            <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
            <h2>Let’s make<br />something <span className="text-gradient">matter.</span></h2>
            <p className="contact-intro">I’d love to hear what you’re working on. Tell me a little about it and let’s start a conversation.</p>
            <div className="contact-links">
              <a href="mailto:muhammadfuzailfurqan@gmail.com">
                <span className="contact-link-icon"><Icon name="mail" size={17} /></span>
                <span className="contact-link-copy"><small>DROP ME AN EMAIL</small><span>muhammadfuzailfurqan@gmail.com</span></span>
                <Icon name="arrow" size={15} />
              </a>
              <a href="https://wa.me/923313883153" target="_blank" rel="noreferrer">
                <span className="contact-link-icon"><Icon name="phone" size={17} /></span>
                <span className="contact-link-copy"><small>FIND ME ON WHATSAPP</small><span>03313883153</span></span>
                <Icon name="arrow" size={15} />
              </a>
              <div className="contact-social-links">
                <a href="https://github.com/codeswithfuzail" target="_blank" rel="noreferrer"><Icon name="github" size={17} /><span>GitHub</span><Icon name="arrow" size={13} /></a>
                <a href="https://www.linkedin.com/in/muhammad-fuzail-73221a439/" target="_blank" rel="noreferrer"><Icon name="linkedin" size={17} /><span>LinkedIn</span><Icon name="arrow" size={13} /></a>
              </div>
            </div>
          </Reveal>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <Reveal className="footer-inner section-wrap">
          <div className="footer-intro"><a className="brand footer-brand" href="#home" aria-label="Muhammad Fuzail home"><BrandLogo sizes="44px" /><span className="brand-name">Muhammad Fuzail</span></a><p>Student and developer in training, learning through study and personal projects.</p></div>
          <div className="footer-column"><h3>Explore</h3><nav aria-label="Footer navigation">{links.map(([label, id]) => <a href={`#${id}`} key={id}>{label === "Journey" ? "Education / Journey" : label}</a>)}</nav></div>
          <div className="footer-column footer-contact"><h3>Get in touch</h3><a href="mailto:muhammadfuzailfurqan@gmail.com">muhammadfuzailfurqan@gmail.com</a><a href="https://wa.me/923313883153" target="_blank" rel="noreferrer">WhatsApp · 03313883153</a></div>
          <div className="footer-column footer-social-column"><h3>Social links</h3><a className="footer-social-link" href="https://github.com/codeswithfuzail" target="_blank" rel="noreferrer"><span className="footer-social-icon"><Icon name="github" size={17} /></span><span>GitHub</span><Icon name="arrow" size={14} /></a><a className="footer-social-link" href="https://www.linkedin.com/in/muhammad-fuzail-73221a439/" target="_blank" rel="noreferrer"><span className="footer-social-icon"><Icon name="linkedin" size={17} /></span><span>LinkedIn</span><Icon name="arrow" size={14} /></a></div>
          <div className="footer-bottom"><span>© Muhammad Fuzail. All rights reserved.</span><a className="back-top" href="#home">Back to top <Icon name="arrow" size={14} /></a></div>
        </Reveal>
      </footer>

      <AnimatePresence>
        {videoOpen && <motion.div className="modal-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }} onClick={() => setVideoOpen(false)}><motion.div className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 6 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }} onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setVideoOpen(false)} aria-label="Close video"><Icon name="close" size={20} /></button><video className="intro-video" controls playsInline preload="metadata" poster="/images/fuzail.png"><source src="/videos/about-intro.mp4" type="video/mp4" />Your browser does not support the video element.</video><div className="modal-caption"><h2 id="video-modal-title">A quick introduction</h2><p>My personal introduction video. Use the player controls to watch.</p></div></motion.div></motion.div>}
      </AnimatePresence>
      <span ref={customCursorRef} className="custom-cursor" aria-hidden="true"><i /></span>
    </div>
  );
}
