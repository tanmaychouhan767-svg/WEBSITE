import { ArrowIcon } from "./arrow-icon";
import Link from "next/link";
import { about, approach, contact, faq, hero, services } from "@/content/home";
import { targetIndustries } from "@/content/industries";
import { articles } from "@/content/insights";
import { portfolioCollections } from "@/content/portfolio";
import { Disclosure } from "@/components/ui/disclosure";
import { BookingLink } from "./consultation-booking";
import { InsightCards } from "./insight-cards";
import { FlowArt } from "./flow-art";
import { JourneyMap } from "./mobile-journey";
import { SectionIntro } from "./section-intro";

export function Hero() {
  return (
    <>
      <section id="top" className="hero dark">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.heading}<br /><em>{hero.emphasis}</em></h1>
            <p>{hero.description}</p>
            <div className="actions">
              <BookingLink>Discuss your growth <ArrowIcon /></BookingLink>
              <a href="#approach" className="btn secondary">Our approach <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <FlowArt />
        </div>
      </section>
      <section className="philosophy" aria-label="Our growth philosophy">
        <ol className="wrap">
          {[
            ["Strategy", "Decide where to focus."],
            ["Authority", "Make expertise visible."],
            ["Reach", "Find the right audience."],
            ["Growth", "Turn interest into conversations."],
          ].map(([name, copy]) => <li key={name}><strong>{name}</strong><span>{copy}</span></li>)}
        </ol>
      </section>
    </>
  );
}

const serviceIcons = [
  "M3 20 12 4l9 16H3Zm5 0 4-7 4 7",
  "M5 3h14v18H5zM8 8h8M8 12h8M8 16h4",
  "M3 19h18M5 15l5-5 4 2 6-7m-5 0h5v5",
  "M3 4h18l-7 9v5l-4 2v-7Z",
];

export function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionIntro {...services} />
        <div className="grid">
          {services.items.map(({ title, description, scope }, index) => (
            <article className="tile service" key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={serviceIcons[index]} />
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
              <Disclosure summary="Explore the service" label={`Explore ${title}`}>
                <p>{scope}</p>
              </Disclosure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const journeyPaths = {
  horizontal: "M12 120 C120 120 165 24 340 80 S580 126 670 58 S895 114 988 24",
  vertical: "M16 8 C35 100 4 160 17 236 S30 341 16 392 S7 499 17 592",
};

export function Approach() {
  return (
    <section className="journey dark" id="approach">
      <div className="wrap">
        <SectionIntro {...approach} />
        <JourneyMap>
          <svg className="journey-horizontal" viewBox="0 0 1000 142" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey-track" d={journeyPaths.horizontal} />
            <path className="journey-progress" d={journeyPaths.horizontal} pathLength="1" />
          </svg>
          <svg className="journey-vertical" viewBox="0 0 36 600" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey-track" d={journeyPaths.vertical} />
            <path className="journey-progress" d={journeyPaths.vertical} pathLength="1" />
          </svg>
          <ol className="process">
            {approach.steps.map(({ label, title, description }) => (
              <li key={label}>
                <span className="milestone" aria-hidden="true">{label}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </JourneyMap>
      </div>
    </section>
  );
}

export function Industries({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="industries" className="soft">
      <div className="wrap editorial">
        <div className="industry-intro">
          <p className="eyebrow">Who we work with</p>
          <Heading>Expertise meets <em>opportunity.</em></Heading>
          <p>For established businesses and experts investing in long-term growth.</p>
        </div>
        <ul className="industry-list">
          {targetIndustries.map(({ slug, name, headline }) => (
            <li key={slug}><Link className="industry-link" href={`/industries/${slug}`}>
              <span><strong>{name}</strong><small>{headline}</small></span>
              <ArrowIcon />
            </Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <SectionIntro eyebrow="Portfolio" heading="Creative work." emphasis="Strategic outcomes." />
        <div className="paired">
          {portfolioCollections.map(({ path, title, description, empty }) => (
            <article className="tile portfolio-preview" key={path}>
              <h3>{title}</h3>
              <p>{description}</p>
              <p className="availability">{empty}</p>
              <Link className="text-link" href={path}>{title} <ArrowIcon /></Link>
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
        <SectionIntro eyebrow="Insights" heading="Ideas worth" emphasis="sharing." />
        <InsightCards articles={articles} />
        <Link href="/insights" className="text-link">All insights <ArrowIcon /></Link>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="soft">
      <div className="wrap editorial">
        <div>
          <SectionIntro {...about} />
          <p>We work alongside your team to answer the questions that matter to customers. Those decisions guide what we publish and promote, from positioning through campaign review.</p>
        </div>
        <div className="brand-story">
          <article><h3>Our mission</h3><p>{about.mission}</p></article>
          <article><h3>Our vision</h3><p>{about.vision}</p></article>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq">
      <div className="wrap editorial">
        <SectionIntro {...faq} />
        <div>
          {faq.items.map(({ question, answer }) => (
            <Disclosure key={question} name="homepage-faq" className="faq" summary={question}>
              <p>{answer}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact dark" id="contact">
      <div className="wrap contact-layout">
        <div>
          <SectionIntro {...contact} description={undefined} />
          <p>{contact.description}</p>
          <BookingLink>Book a growth consultation <ArrowIcon /></BookingLink>
        </div>
        <FlowArt consultation />
      </div>
    </section>
  );
}
