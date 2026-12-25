import Image from "next/image";
import { site } from "@/data/site";
import ThemeToggle from "@/components/ThemeToggle";
import ContactForm from "@/components/ContactForm";
import { asset } from "@/lib/asset";
import RevealObserver from "@/components/RevealObserver";
import CountUp from "@/components/CountUp";
import MobileMenu from "@/components/MobileMenu";
import type { CSSProperties } from "react";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

function Photo({ src, alt, label, ratio, className = "", reveal = false }: { src: string; alt: string; label: string; ratio: string; className?: string; reveal?: boolean }) {
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }} data-reveal={reveal ? "" : undefined}>
      {src ? (
        <Image src={asset(src)} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "cover" }} priority={label === "Hero portrait"} />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Home() {
  const { hero, stats, training, acting, reviews, contact, socials } = site;
  const year = new Date().getFullYear();

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <RevealObserver />

      <header className="header">
        <nav className="container nav" aria-label="Main">
          {site.logo.onDark || site.logo.onLight ? (
            <a href="#top" className="logo-link" aria-label={`${site.brand}, back to top`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(site.logo.onDark || site.logo.onLight)} alt={site.brand} className="logo-img logo-on-dark" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(site.logo.onLight || site.logo.onDark)} alt="" aria-hidden="true" className="logo-img logo-on-light" />
            </a>
          ) : (
            <a href="#top" className="logo display">
              {site.brand}
              <span className="accent">.</span>
            </a>
          )}
          <div className="nav-links">
            <a href="#training">Training</a>
            <a href="#acting">Acting</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions">
            <ThemeToggle className="theme-toggle header-toggle" />
            <MobileMenu />
            <a href="#contact" className="btn btn-accent nav-cta">Book<span className="hide-xs">&nbsp;a free consult</span></a>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* HERO */}
        <section id="top" className="container hero">
          <div className="hero-text">
            <p className="eyebrow">{site.tagline}</p>
            <h1 className="display hero-title">
              {hero.headlineLine1}
              <br />
              {hero.headlineLine2}
            </h1>
            <p className="lead">{hero.intro}</p>
            <div className="btn-row">
              <a href="#training" className="btn btn-accent">See training plans</a>
              <a href="#acting" className="btn btn-outline">Watch showreel</a>
            </div>
          </div>
          <div className="hero-media">
            <Photo src={hero.image.src} alt={hero.image.alt} label="Hero portrait" ratio="4 / 5" />
            <div className="badge">
              <span className="badge-small">{hero.badgeSmall}</span>
              <span className="badge-big">{hero.badgeBig}</span>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats-band" aria-label="Highlights">
          <div className="container stats">
            {stats.map((s, i) => (
              <div key={s.label} data-reveal style={stagger(i)}>
                <CountUp value={s.value} className="display stat-value" />
                <p className="muted">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TRAINING */}
        <section id="training" className="container section">
          <div className="section-head" data-reveal>
            <h2 className="display h2">Personal<br />training</h2>
            <p className="lead">{training.intro}</p>
          </div>
          <div className="cards">
            {training.packages.map((p, i) => (
              <article key={p.label} className={`card price-card ${p.featured ? "featured" : ""}`} data-reveal style={stagger(i)}>
                <p className="card-label">{p.label}</p>
                <p className="price">
                  {p.prefix && <span className="price-unit">{p.prefix}</span>}
                  <span className="display price-value">{p.price}</span>
                  {p.unit && <span className="price-unit"> {p.unit}</span>}
                </p>
                <p className="card-text">{p.description}</p>
                <ul className="checks">
                  {p.features.map((f) => (
                    <li key={f}><Check /> {f}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="online" data-reveal>
            <p><strong>{training.online.title}</strong><span className="muted">: {training.online.text}</span></p>
            <a href="#contact" className="btn btn-outline">Ask about online</a>
          </div>

          <div className="how">
            <Photo src={training.image.src} alt={training.image.alt} label="Training photo" ratio="3 / 2" className="how-photo" reveal />
            <div className="how-steps">
              <h3 className="display h3" data-reveal>How it works</h3>
              {training.steps.map((s, i) => (
                <div key={s.title} className="step" data-reveal style={stagger(i + 1)}>
                  <span className="display step-num">{String(i + 1).padStart(2, "0")}</span>
                  <p className="muted"><strong className="strong">{s.title}</strong> {s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACTING */}
        <section id="acting" className="invert">
          <div className="container section">
            <div className="section-head" data-reveal>
              <h2 className="display h2">On screen<br />and stage</h2>
              <p className="lead">{acting.intro}</p>
            </div>
            <div className="media-row" data-reveal>
              {acting.showreelEmbedUrl ? (
                <div className="photo reel">
                  <iframe
                    src={acting.showreelEmbedUrl}
                    title={`${site.name} showreel`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <Photo src="" alt="" label="Showreel video" ratio="16 / 9" className="reel" />
              )}
              <Photo src={acting.headshot.src} alt={acting.headshot.alt} label="Headshot" ratio="4 / 5" className="headshot" />
            </div>
            <div className="acting-info">
              <div className="credits" data-reveal>
                <p className="card-label">Selected credits</p>
                <ul>
                  {acting.credits.map((c) => (
                    <li key={c.title}>
                      <span className="credit-title">{c.title}</span>
                      <span className="muted">{c.type}</span>
                      <span className="muted">{c.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="acting-side" data-reveal style={stagger(1)}>
                <p className="card-label">Skills</p>
                <p>{acting.skills}</p>
                <p className="card-label">Representation</p>
                <p>{acting.agent}<br />Spotlight PIN: {acting.spotlightPin}</p>
                <a href="#contact" className="btn btn-solid">Casting enquiries</a>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="container section">
          <h2 className="display h2" data-reveal>What clients say</h2>
          <div className="cards">
            {reviews.map((r, i) => (
              <figure key={i} className="card review" data-reveal style={stagger(i)}>
                <blockquote>“{r.quote}”</blockquote>
                <figcaption className="muted">{r.name} · {r.detail}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-band">
          <div className="container section contact">
            <div className="contact-info" data-reveal>
              <h2 className="display h2">Let&apos;s get<br />to work.</h2>
              <p className="lead">{contact.intro}</p>
              <p className="contact-lines">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <br />
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                <br />
                <span className="muted">{contact.location}</span>
              </p>
              <div className="socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                ))}
              </div>
            </div>
            <div className="contact-form-wrap" data-reveal style={stagger(1)}>
              <ContactForm interests={contact.interests} siteName={site.brand} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {year} {site.brand}. Personal training and acting by {site.name}, London.</span>
          <span>{site.footerNote}</span>
          <span className="credit">
            Developed and Maintained by{" "}
            <a href="https://jeewhiddala.com/" target="_blank" rel="noopener">JeewHiddala</a>
          </span>
        </div>
      </footer>
    </>
  );
}
