import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { caseStudies } from "@/data/caseStudies";
import HoverLiftLink from "@/components/HoverLiftLink";
import "./home.css";

const impactItems = [
  { metric: "Weeks → minutes", label: "Data mapping", detail: "Platter", id: "platter-onboarding" },
  { metric: "3×", label: "Loyalty engagement uplift", detail: "WalkUp", id: "walkup" },
  { metric: "40%", label: "Faster onboarding completion", detail: "Hipen Media", id: "hipen-media" },
];

// "How I work" — the four capabilities, as written. The diagram shows how
// they connect; the words are the framework, not project stories.
const strengths = [
  { number: "01", phase: "Map", title: "Process mapping and workflow design", detail: "Map the current process, find the friction and design a clearer path." },
  { number: "02", phase: "Decide", title: "Discovery and prioritisation", detail: "Use research, evidence and constraints to decide what to solve first." },
  { number: "03", phase: "Make the case", title: "Commercial judgement and measurable outcomes", detail: "Connect product decisions to revenue, savings and the measures that show progress." },
  { number: "04", phase: "Ship", title: "Cross functional delivery", detail: "Work with Product, engineering, Finance and Operations to get decisions shipped." },
];

const featuredWorkIds = ["platter-onboarding", "hipen-media", "westpak"];
const workTeaser = caseStudies
  .filter(({ id }) => featuredWorkIds.includes(id))
  .map(({ id, index, title }) => ({ id, index, title }));

const Index = () => {
  const heroMainRef = useRef<HTMLDivElement>(null);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Hero headline stagger clip-reveal
  useEffect(() => {
    const lines = document.querySelectorAll("h1.display .line");
    lines.forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = i * 80 + "ms";
    });
    requestAnimationFrame(() => {
      lines.forEach((el) => el.classList.add("in"));
    });
  }, []);

  // Cursor spotlight on hero
  useEffect(() => {
    const hero = heroMainRef.current;
    if (!hero) return;
    const handler = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    };
    hero.addEventListener("pointermove", handler);
    return () => hero.removeEventListener("pointermove", handler);
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-main" ref={heroMainRef}>
          <div className="wrap">
            <div className="hero-status">
              <span className="hero-dot" />
              <span className="hero-status-label">Available — London / remote</span>
            </div>
            <h1 className="display">
              <span className="line">LUCAS</span>
              <span className="line">DANELUZ</span>
            </h1>
            <p className="hero-role">Product Manager</p>
            <div className="hero-copy">
              <div>
                <p className="hero-statement">
                  Most of my work starts before anyone agrees <span className="hero-statement-accent">what the problem is.</span> I try to get a team to one clear version of it, then keep the roadmap small enough to actually ship.
                </p>
                <p className="hero-intro">
                  Founding PM at Platter, a B2B SaaS platform for food manufacturers and wholesalers, where I shipped an onboarding automation tool that took data mapping from 1–2 weeks to minutes.
                </p>
                <p className="hero-intro">
                  Before Product I spent ten years in Procurement and supply chain, so I still read a product problem commercially — where the revenue is, what it saves, and how we measure the result.
                </p>
              </div>
              <dl className="hero-facts">
                <div><dt>Last role</dt><dd>Founding PM, Platter</dd></div>
                <div><dt>Focus</dt><dd>B2B SaaS, AI workflow</dd></div>
                <div><dt>Before Product</dt><dd>10 yrs Procurement</dd></div>
              </dl>
            </div>
            <div className="hero-foot">
              <div className="hero-actions">
                <Link className="hero-cta" to="/work">View case studies</Link>
                <Link className="hero-cta secondary" to="/about">About</Link>
                <a className="hero-cta secondary" href="/Lucas_Daneluz-CV.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="impact-strip reveal">
        <div className="wrap">
          <div className="impact-head">
            <h2>SELECTED IMPACT</h2>
            <p>Numbers from automation, onboarding and operations.</p>
          </div>
          <div className="impact-grid">
            {impactItems.map((item) => (
              <HoverLiftLink key={item.detail} to={`/case-studies/${item.id}`} className="impact-card">
                <span className={`impact-metric${item.metric.length > 6 ? " impact-metric-long" : ""}`}>{item.metric}</span>
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
              </HoverLiftLink>
            ))}
          </div>
        </div>
      </section>

      {/* STRENGTHS */}
      <section className="strengths-strip reveal" id="how">
        <div className="wrap">
          <div className="impact-head">
            <h2>HOW I WORK</h2>
            <p>Four capabilities that run as a loop, not a checklist.</p>
          </div>
          <div className="how-body">
            {/* One loop for the whole framework. Decorative to assistive tech:
                the list beside it carries the same information. */}
            <figure className="how-loop">
              <svg viewBox="0 0 240 240" role="img" aria-label="The four steps as a loop: map, decide, make the case, ship, back to map.">
                <circle className="how-loop-track" cx="120" cy="120" r="82" />
                {/* Arrows point clockwise, following 01→02→03→04. */}
                <path className="how-loop-arrow" d="M 200 62 L 208 54 L 210 65" />
                <path className="how-loop-arrow" d="M 178 178 L 186 186 L 175 188" />
                <path className="how-loop-arrow" d="M 62 200 L 54 208 L 65 210" />
                <path className="how-loop-arrow" d="M 40 62 L 32 54 L 30 65" />
                <g className="how-loop-node">
                  <circle cx="120" cy="38" r="4" />
                  <text x="120" y="16" textAnchor="middle">01</text>
                </g>
                <g className="how-loop-node">
                  <circle cx="202" cy="120" r="4" />
                  <text x="228" y="124" textAnchor="middle">02</text>
                </g>
                <g className="how-loop-node">
                  <circle cx="120" cy="202" r="4" />
                  <text x="120" y="230" textAnchor="middle">03</text>
                </g>
                <g className="how-loop-node">
                  <circle cx="38" cy="120" r="4" />
                  <text x="12" y="124" textAnchor="middle">04</text>
                </g>
                <text className="how-loop-label" x="120" y="116" textAnchor="middle">THE</text>
                <text className="how-loop-label" x="120" y="132" textAnchor="middle">LOOP</text>
              </svg>
              <figcaption>Each step feeds the next. The loop restarts when delivery changes the problem.</figcaption>
            </figure>
            <ol className="strengths-grid">
              {strengths.map((strength) => (
                <li key={strength.number} className="strength-card hover-lift">
                  <div className="strength-step">
                    <span className="strength-number">{strength.number}</span>
                  </div>
                  <p className="strength-phase">{strength.phase}</p>
                  <h3>{strength.title}</h3>
                  <p>{strength.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* WORK TEASER */}
      <section className="work-teaser reveal" id="work">
        <div className="wrap">
          <div className="work-teaser-head">
            <h2>FEATURED WORK</h2>
            <HoverLiftLink to="/work" className="work-teaser-cta">View all →</HoverLiftLink>
          </div>
          <div className="work-teaser-list">
            {workTeaser.map((w) => (
              <HoverLiftLink key={w.id} to={`/case-studies/${w.id}`} className="work-teaser-item">
                <span className="work-teaser-index">{w.index}</span>
                <span className="work-teaser-title">{w.title}</span>
                <span className="work-teaser-arrow">→</span>
              </HoverLiftLink>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAL BUILD */}
      <section className="personal-build reveal">
        <div className="wrap">
          <div className="personal-build-inner">
            <div>
              <p className="personal-build-label">AI-ASSISTED BUILD</p>
              <h2>Run Your Pace</h2>
              <p>I build rather than only specify. Run Your Pace is a Couch-to-5K app I built with Claude Code around a scroll interaction for setting intervals — live, and part of my own training. This site is built the same way.</p>
            </div>
            <div className="personal-build-visual">
              <img src="/run-your-pace/home.png" alt="Run Your Pace app home screen" loading="lazy" decoding="async" />
            </div>
            <Link className="hero-cta secondary" to="/case-studies/run-your-pace">Explore the app →</Link>
          </div>
          <div className="personal-build-inner">
            <div>
              <h2>Garmin Dashboard</h2>
              <p>In Garmin, I had to hunt and scroll to find what I wanted. I made a personal dashboard with my views on a strip at the bottom. I set out what I needed and AI wrote the code.</p>
            </div>
            <div className="personal-build-visual">
              <img src="/garmin-dashboard/steps.png" alt="Garmin Dashboard steps screen with example data" loading="lazy" decoding="async" />
            </div>
            <Link className="hero-cta secondary" to="/case-studies/garmin-dashboard">Explore the dashboard →</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta reveal" id="contact">
        <div className="wrap">
          <p className="cta-label">Hiring a Product Manager?</p>
          <h2>I&apos;d like to hear about the problem you&apos;re stuck on.</h2>
          <Link className="cta-link" to="/contact">Get in touch →</Link>
        </div>
      </section>

      <footer className="footer-b">
        <div className="wrap">
          <span>© 2026 Lucas Daneluz</span>
          <div className="socials">
            <a href="/Lucas_Daneluz-CV.pdf" target="_blank" rel="noopener noreferrer">CV</a>
            <a href="mailto:lucas.daneluz@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/lucasdaneluz" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
