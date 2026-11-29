import { Disclosure } from "@/components/ui/disclosure";
import {
  about,
  approach,
  contact,
  faq,
  hero,
  industries,
  insights,
  services,
  work,
} from "@/content/home";
import { SectionIntro } from "./section-intro";

export function Hero() {
  return (
    <>
      <div id="top" className="hero">
        <div className="wrap">
          <div className="eyebrow">{hero.eyebrow}</div>
          <h1>
            {hero.heading}
            <br />
            <em>{hero.emphasis}</em>
          </h1>
          <div className="hero-bottom">
            <p>{hero.description}</p>
            <div className="actions">
              <a href="#contact" className="btn">
                Discuss your growth <span aria-hidden="true">↗</span>
              </a>
              <a href="#approach" className="btn secondary">
                Our approach ↓
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="ribbon">
        <div className="wrap">
          {hero.ribbon.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </>
  );
}

export function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionIntro {...services} />
        <div className="grid">
          {services.items.map(({ label, title, description, scope }) => (
            <article className="tile" key={label}>
              <span className="num">{label}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="pill">{scope}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section className="feature" id="approach">
      <div className="wrap">
        <div className="eyebrow">{approach.eyebrow}</div>
        <h2>
          {approach.heading}
          <br />
          <em>{approach.emphasis}</em>
        </h2>
        <div className="process">
          {approach.steps.map(({ label, title, description }) => (
            <div className="step" key={label}>
              <span className="num">{label}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries">
      <div className="wrap">
        <SectionIntro {...industries} />
        <div className="three">
          {industries.items.map(({ title, symbol, description }) => (
            <article className="tile industry" key={title}>
              <span className="symbol" aria-hidden="true">
                {symbol}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <SectionIntro {...work} />
        <div className="proof-note">
          <strong>Portfolio preview:</strong> {work.notice}
        </div>
        <div className="three">
          {work.items.map(({ title, placeholder, description }) => (
            <article className="tile" key={title}>
              <div className="placeholder">{placeholder}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section id="insights">
      <div className="wrap">
        <SectionIntro {...insights} />
        <div className="three">
          {insights.items.map(({ category, title, summary, body }) => (
            <article className="article" key={title}>
              <div className="eyebrow">{category}</div>
              <h3>{title}</h3>
              <p>{summary}</p>
              <Disclosure summary="Read insight">
                <p>{body}</p>
              </Disclosure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <div className="eyebrow">{about.eyebrow}</div>
          <h2>
            {about.heading}
            <br />
            <em>{about.emphasis}</em>
          </h2>
          <p>{about.description}</p>
        </div>
        <div className="tile">
          <h3>Our mission</h3>
          <p>{about.mission}</p>
          <h3>Our vision</h3>
          <p>{about.vision}</p>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section>
      <div className="wrap">
        <SectionIntro {...faq} />
        {faq.items.map(({ question, answer }) => (
          <Disclosure key={question} className="faq" summary={question}>
            <p>{answer}</p>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="eyebrow">{contact.eyebrow}</div>
        <h2>
          {contact.heading} <em>{contact.emphasis}</em>
        </h2>
        <p>{contact.description}</p>
        <a className="btn" id="book" href="#booking-status">
          Book a growth consultation <span aria-hidden="true">↗</span>
        </a>
        <p className="notice" id="booking-status" role="status">
          {contact.bookingNotice}
        </p>
      </div>
    </section>
  );
}
