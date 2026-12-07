import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSwitcher from "../components/LanguageSwitcher";
import TearEdge from "../components/TearEdge";
import { styleCategories } from "../data/styles";
import { WORK_ITEMS } from "../data/works";
import "./Home.css";

// const MAP_EMBED =
//   "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193.1653861741443!2d28.8960606113497!3d47.0418207094536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97c8fbd529b97%3A0xab82d17b03607a6f!2zU3RyYWRhIFBldHJ1IFphZG5pcHJ1IDE4LCBNRC0yMDQ0LCBDaGnImWluxIN1LCDQnNC-0LvQtNC-0LLQsA!5e1!3m2!1sru!2s!4v1763831396656!5m2!1sru!2s";
// const MAP_EXTERNAL =
//   "https://maps.google.com/?q=Strada+Petru+Zadnipru+18,+Chișinău";

const THUMBS = [
  "/tattoostyle/japan/1.jpg",
  "/tattoostyle/black gray/1.jpg",
  "/tattoostyle/ornamental/q.jpg",
];

const CONTACTS = [
  {
    label: "Telegram",
    href: "https://t.me/MurMur13tattoo",
    handle: "@MurMur13tattoo",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/37378986338",
    handle: "+373 789 863 38",
  },
  {
    label: "Viber",
    href: "https://chats.viber.com/37378986338",
    handle: "+373 789 863 38",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/murmur13tattoo/",
    handle: "@murmur13tattoo",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@murmur13tattoo",
    handle: "@murmur13tattoo",
  },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M7 17L17 7M17 7H8M17 7V16"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const asList = (value: unknown): string[] =>
  Array.isArray(value) ? value : [];

export default function Home() {
  const { t, language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const nav = [
    { href: "#hero", label: t("landing.nav.home") },
    { href: "#about", label: t("landing.nav.about") },
    { href: "#work", label: t("landing.nav.work") },
    { href: "#styles", label: t("landing.nav.styles") },
    { href: "#process", label: t("landing.nav.process") },
    { href: "#book", label: t("landing.book") },
  ];

  const benefits = [
    {
      num: "01",
      title: t("benefits.items.individual.title"),
      text: t("benefits.items.individual.text"),
    },
    {
      num: "02",
      title: t("benefits.items.visualization.title"),
      text: t("benefits.items.visualization.text"),
    },
    {
      num: "03",
      title: t("benefits.items.pricing.title"),
      text: t("benefits.items.pricing.text"),
    },
  ];

  const steps = [
    {
      label: t("process.steps.consultation.label"),
      items: asList(t("process.steps.consultation.items")),
    },
    {
      label: t("process.steps.process.label"),
      items: asList(t("process.steps.process.items")),
    },
    {
      label: t("process.steps.aftercare.label"),
      items: asList(t("process.steps.aftercare.items")),
    },
  ];

  const styles = useMemo(
    () =>
      styleCategories.flatMap((cat) =>
        cat.styles
          .filter((s) => s.images?.[0])
          .map((s) => {
            const key = `styles.items.${s.id}`;
            const translated = t(key);
            return {
              id: s.id,
              name: s.name,
              description:
                translated && translated !== key ? translated : s.description,
              src: s.images[0],
            };
          })
      ),
    [language, t]
  );

  const [activeStyleId, setActiveStyleId] = useState(styles[0]?.id ?? "");
  const activeStyle =
    styles.find((s) => s.id === activeStyleId) ?? styles[0];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="landing">
      <nav
        className={`landing-nav assemble assemble--from-top ${menuOpen ? "is-open" : ""}`}
        aria-label="Main"
        style={{ ["--a-delay" as string]: "0.1s" }}
      >
        <a href="#hero" className="landing-brand" onClick={closeMenu}>
          <img src={logo} alt="" width={40} height={40} />
          <span>
            Mur Mur 13
            <br />
            Tattoo Studio
          </span>
        </a>

        <ul className="landing-links">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="landing-nav-right">
          <div className="landing-lang-desktop">
            <LanguageSwitcher />
          </div>
          <a href="#book" className="landing-nav-cta" onClick={closeMenu}>
            <span className="cta-full">{t("landing.book")}</span>
            <span className="cta-short">{t("home.book")}</span>
            <Arrow />
          </a>
          <button
            type="button"
            className="landing-burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="landing-drawer" role="dialog" aria-label="Menu">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <div className="landing-drawer-lang">
            <LanguageSwitcher variant="inline" onPick={closeMenu} />
          </div>
        </div>
      )}

      {/* —— Hero —— */}
      <header className="hero-block" id="hero">
        <h1 className="sr-only">{t("landing.seoTitle")}</h1>
        <div
          className="hero-giant assemble assemble--from-top"
          aria-hidden
          style={{ ["--a-delay" as string]: "0.22s" }}
        >
          MUR MUR 13
        </div>

        <div
          className="hero-figure assemble assemble--from-bottom"
          style={{ ["--a-delay" as string]: "0.4s" }}
        >
          <div className="hero-figure-slot">
            <img
              src="/hero-figure.png?v=5"
              alt="Mur Mur 13 tattoo artist"
              width={1087}
              height={1446}
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>

        <div
          className="hero-rail hero-rail--left assemble assemble--from-left"
          style={{ ["--a-delay" as string]: "0.55s" }}
        >
          <a
            href="https://www.instagram.com/murmur13tattoo/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@murmur13tattoo"
            target="_blank"
            rel="noreferrer"
          >
            TikTok
          </a>
          <a href="tel:+37378986338">+373 789 863 38</a>
        </div>

        <p
          className="hero-quote assemble assemble--from-right"
          style={{ ["--a-delay" as string]: "0.5s" }}
        >
          {t("landing.quote")}
        </p>

        <div
          className="hero-bottom assemble assemble--from-bottom"
          style={{ ["--a-delay" as string]: "0.7s" }}
        >
          <p className="hero-location">{t("landing.location")}</p>
          <a href="#work" className="hero-see-work">
            <span className="hero-see-work-label">{t("landing.seeWork")}</span>
            <div className="hero-thumbs">
              {THUMBS.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" />
              ))}
            </div>
            <Arrow />
          </a>
        </div>
      </header>

      {/* —— Benefits (dark) —— */}
      <section className="block block--dark" id="benefits">
        <div className="block-inner reveal">
          <h2 className="block-title fly fly--down">{t("benefits.title")}</h2>
          <div className="benefit-strip">
            {benefits.map((b, i) => (
              <article
                key={b.num}
                className={`benefit-tile fly ${i % 2 === 0 ? "fly--left" : "fly--right"}`}
                style={{ ["--fly-delay" as string]: `${0.14 + i * 0.14}s` }}
              >
                <div className="benefit-tile-num">{b.num}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* —— About (light) —— */}
      <section className="block block--light" id="about">
        <TearEdge position="top" />
        <div className="block-inner reveal">
          <div className="about-layout">
            <div
              className="about-main fly fly--left"
              style={{ ["--fly-delay" as string]: "0.1s" }}
            >
              <p className="about-kicker">{t("landing.aboutKicker")}</p>
              <h2 className="about-headline">
                <span>{t("landing.aboutLine1")}</span>
                <span>{t("landing.aboutLine2")}</span>
              </h2>
              <p className="about-text">{t("home.description")}</p>
              <ul className="about-points">
                {[
                  t("landing.aboutPoint1"),
                  t("landing.aboutPoint2"),
                  t("landing.aboutPoint3"),
                ].map((point, i) => (
                  <li key={point}>
                    <span className="about-point-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <aside
              className="about-side fly fly--right"
              style={{ ["--fly-delay" as string]: "0.22s" }}
            >
              <div className="about-card">
                <a href="#book" className="about-cta">
                  {t("landing.contactMe")}
                  <Arrow />
                </a>
                <div className="about-connect">
                  <span className="about-connect-label">
                    {t("landing.connect")}
                  </span>
                  <a
                    className="about-link"
                    href="https://t.me/MurMur13tattoo"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Telegram</span>
                    <strong>@MurMur13tattoo</strong>
                  </a>
                  <a
                    className="about-link"
                    href="https://www.instagram.com/murmur13tattoo/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Instagram</span>
                    <strong>@murmur13tattoo</strong>
                  </a>
                  <a className="about-link" href="tel:+37378986338">
                    <span>Phone</span>
                    <strong>+373 789 863 38</strong>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
        <TearEdge position="bottom" />
      </section>

      {/* —— Work / Instagram marquee (dark) —— */}
      <section className="block block--dark" id="work">
        <div className="block-inner reveal">
          <h2 className="block-title fly fly--down">{t("feed.title")}</h2>
          <p
            className="block-lead fly fly--up"
            style={{ ["--fly-delay" as string]: "0.08s" }}
          >
            {t("feed.description")}
          </p>
        </div>

        <div className="work-marquee reveal" aria-label={t("feed.title")}>
          <ul className="work-marquee-list">
            {WORK_ITEMS.map((item, i) => (
              <li
                key={item.src}
                className="fly fly--right"
                style={{
                  ["--fly-delay" as string]: `${0.12 + (i % 8) * 0.1}s`,
                }}
              >
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="work-card"
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    width={480}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="block-inner work-more-wrap">
          <a
            className="work-more"
            href="https://www.instagram.com/murmur13tattoo/"
            target="_blank"
            rel="noreferrer"
          >
            {t("feed.moreWorks")}
            <Arrow />
          </a>
        </div>
      </section>

      {/* —— Styles (light) —— */}
      <section className="block block--light" id="styles">
        <TearEdge position="top" />
        <div className="block-inner reveal">
          <h2 className="block-title fly fly--down">{t("styles.tag")}</h2>
          <p
            className="block-lead block-lead--ink fly fly--up"
            style={{ ["--fly-delay" as string]: "0.08s" }}
          >
            {t("styles.description")}
          </p>
        </div>

        {/* Mobile: horizontal cards like works */}
        <div className="styles-strip" aria-label={t("styles.tag")}>
          <ul className="styles-strip-list">
            {styles.map((style) => (
              <li key={style.id}>
                <button
                  type="button"
                  className={`styles-strip-card ${
                    style.id === activeStyle?.id ? "is-active" : ""
                  }`}
                  onClick={() => setActiveStyleId(style.id)}
                >
                  <img
                    src={style.src}
                    alt={style.name}
                    width={480}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <span>{style.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {activeStyle && (
          <div
            className="block-inner styles-mobile-copy"
            key={activeStyle.id}
          >
            <h3>{activeStyle.name}</h3>
            <p>{activeStyle.description}</p>
            <a href="#book" className="about-cta">
              {t("landing.contactMe")}
              <Arrow />
            </a>
          </div>
        )}

        {/* Desktop picker */}
        {activeStyle && (
          <div className="block-inner styles-picker-wrap">
            <div className="styles-picker">
              <div className="styles-list" role="tablist" aria-label="Styles">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    role="tab"
                    aria-selected={style.id === activeStyle.id}
                    className={`styles-list-btn ${
                      style.id === activeStyle.id ? "is-active" : ""
                    }`}
                    onClick={() => setActiveStyleId(style.id)}
                  >
                    {style.name}
                  </button>
                ))}
              </div>
              <div className="styles-detail" role="tabpanel">
                <div className="styles-detail-media">
                  <img
                    key={activeStyle.src}
                    src={activeStyle.src}
                    alt={activeStyle.name}
                    loading="lazy"
                  />
                </div>
                <div className="styles-detail-copy">
                  <h3>{activeStyle.name}</h3>
                  <p>{activeStyle.description}</p>
                  <a href="#book" className="about-cta">
                    {t("landing.contactMe")}
                    <Arrow />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
        <TearEdge position="bottom" />
      </section>

      {/* —— Process (dark) —— */}
      <section className="block block--dark" id="process">
        <div className="block-inner reveal">
          <h2 className="block-title fly fly--down">{t("process.title")}</h2>
          <div className="process-list">
            {steps.map((step, i) => (
              <article
                key={step.label}
                className={`process-item fly ${
                  i === 1 ? "fly--down" : i === 0 ? "fly--left" : "fly--right"
                }`}
                style={{ ["--fly-delay" as string]: `${0.14 + i * 0.16}s` }}
              >
                <p className="process-num">{String(i + 1).padStart(2, "0")}</p>
                <h3>{step.label}</h3>
                <ul>
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* —— Booking (map / address commented out) —— */}
      <section className="block block--dark" id="book">
        <div className="block-inner reveal">
          <p
            className="contact-kicker fly fly--left"
            style={{ ["--fly-delay" as string]: "0.1s" }}
          >
            {t("booking.tag")}
          </p>
          <h2
            className="contact-title fly fly--down"
            style={{ ["--fly-delay" as string]: "0.18s" }}
          >
            {t("booking.title")}
          </h2>
          <p
            className="contact-lead fly fly--right"
            style={{ ["--fly-delay" as string]: "0.28s" }}
          >
            {t("booking.description")}
          </p>
          <div
            className="contact-channels fly fly--up"
            style={{ ["--fly-delay" as string]: "0.36s" }}
          >
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="contact-channel"
              >
                {c.label}
              </a>
            ))}
          </div>
          {/*
          <div className="contact-facts">
            <div>
              <span>{t("booking.location")}</span>
              <strong>Petru Zadnipru 18, Chișinău</strong>
            </div>
          </div>
          <div className="contact-map">…</div>
          */}
        </div>
      </section>

      {/* —— Footer —— */}
      <footer className="block block--dark site-footer" id="close">
        <div className="block-inner">
          <p className="close-quote">{t("landing.closeQuote")}</p>
          <h2 className="close-giant">{t("landing.closeTitle")}</h2>
          <div className="footer-contacts">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="footer-contact"
              >
                <span>{c.label}</span>
                <strong>{c.handle}</strong>
              </a>
            ))}
            <a className="footer-contact" href="tel:+37378986338">
              <span>{t("booking.phone")}</span>
              <strong>+373 789 863 38</strong>
            </a>
            {/*
            <a className="footer-contact" href={MAP_EXTERNAL} target="_blank" rel="noreferrer">
              <span>{t("booking.location")}</span>
              <strong>Petru Zadnipru 18, Chișinău</strong>
            </a>
            */}
          </div>
          <div className="close-bar">
            <span>© Mur Mur 13 · Chișinău · 2026</span>
            <div className="close-bar-links">
              <a href="#book">{t("landing.book")}</a>
              <Link to="/privacy">{t("legal.privacyLink")}</Link>
              <Link to="/privacy">{t("legal.cookiesLink")}</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
