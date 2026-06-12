import Link from "next/link";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">AI mobility intelligence for safer cities</p>
            <h1>Building the future of cities with intelligent mobility systems.</h1>
            <p className="hero-copy">
              Intelligent Systems Innovation builds the future of cities with AI-powered mobility intelligence and
              human-centric safety systems.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/contact">
                Contact Us
              </Link>
              <Link className="button secondary" href="/#solutions">
                Explore Solutions
              </Link>
            </div>
          </div>

          <div className="hero-panel" aria-label="Company highlights">
            <div className="panel-card">
              <span className="panel-label">Mobility Intelligence</span>
              <strong>AI</strong>
              <p>Real-time insight for safer streets, smarter traffic, and better city decisions.</p>
            </div>
            <div className="panel-grid">
              <div>
                <strong>24/7</strong>
                <span>City awareness</span>
              </div>
              <div>
                <strong>360</strong>
                <span>Safety view</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="solutions">
          <div className="section-heading">
            <p className="eyebrow">Solutions</p>
            <h2>AI systems for mobility, safety, and urban operations.</h2>
          </div>
          <div className="cards">
            <article className="card">
              <span className="card-icon">01</span>
              <h3>Road Traffic Analytics</h3>
              <p>Use vehicle classification technology to understand traffic movement and road behavior.</p>
            </article>
            <article className="card">
              <span className="card-icon">02</span>
              <h3>Foot Traffic Analytics</h3>
              <p>Use people counting technology to measure pedestrian activity and public-space flow.</p>
            </article>
            <article className="card">
              <span className="card-icon">03</span>
              <h3>Traffic Violations Detection</h3>
              <p>Use license plate recognition technology to detect and review traffic violations.</p>
            </article>
          </div>
          <Link className="button secondary section-action" href="/products">
            Learn More
          </Link>
        </section>

        <section className="split-section" id="projects">
          <div>
            <p className="eyebrow">Projects</p>
            <h2>Practical deployments for future-ready cities.</h2>
          </div>
          <div className="feature-list">
            <div>
              <h3>Smart Intersection Monitoring</h3>
              <p>Computer vision and analytics for understanding traffic flow and potential conflict points.</p>
            </div>
            <div>
              <h3>Public Safety Intelligence</h3>
              <p>Human-centric systems designed to assist teams without replacing operational judgment.</p>
            </div>
            <div>
              <h3>Urban Mobility Dashboards</h3>
              <p>Clear reporting surfaces for city leaders, transport teams, and infrastructure partners.</p>
            </div>
          </div>
        </section>

        <section className="section news-section" id="news">
          <div className="section-heading">
            <p className="eyebrow">News</p>
            <h2>Company updates and mobility intelligence insights.</h2>
          </div>
          <div className="news-grid">
            <article className="news-card">
              <span>Company</span>
              <h3>ISI expands work on AI-enabled city safety systems</h3>
              <p>New research and deployments focus on safer, more responsive urban environments.</p>
            </article>
            <article className="news-card">
              <span>Insight</span>
              <h3>Why mobility intelligence matters for modern cities</h3>
              <p>Better data helps cities understand movement, risk, and infrastructure needs.</p>
            </article>
            <article className="news-card">
              <span>Technology</span>
              <h3>Human-centric AI starts with explainable operations</h3>
              <p>Safety systems should support people with clear signals and useful context.</p>
            </article>
          </div>
        </section>

        <section className="section about-section" id="company">
          <div className="section-heading">
            <p className="eyebrow">Company</p>
            <h2>We design intelligent systems that help cities move safely.</h2>
          </div>
          <div className="about-content">
            <p>
              Intelligent Systems Innovation works at the intersection of artificial intelligence, transportation,
              safety, and urban planning. Our goal is to make mobility data useful, reliable, and human-centered for
              the people responsible for city operations.
            </p>
            <div className="about-stats">
              <div>
                <strong>AI</strong>
                <span>Powered analytics</span>
              </div>
              <div>
                <strong>City</strong>
                <span>Scale thinking</span>
              </div>
              <div>
                <strong>Safe</strong>
                <span>Human-first design</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="eyebrow">Contact Us</p>
            <h2>Talk to us about smarter, safer mobility.</h2>
            <p>Replace the sample contact details below with your company email, phone number, and location before publishing.</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
