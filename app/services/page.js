import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";

export const metadata = {
  title: "Services",
  description:
    "Services from Intelligent Systems Innovation including consulting, seminars, and workshops for AI mobility intelligence.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="subpage-hero">
          <p className="eyebrow">Services</p>
          <h1>Services for learning, planning, and applying AI mobility intelligence.</h1>
          <p>
            ISI helps cities, agencies, and partners understand what AI mobility intelligence can do and how to apply it
            responsibly.
          </p>
        </section>

        <section className="section">
          <div className="cards">
            <article className="card product-card">
              <span className="card-icon">01</span>
              <h3>Consulting</h3>
              <p>Advisory support for mobility intelligence strategy, technical planning, deployment design, and data use.</p>
            </article>
            <article className="card product-card">
              <span className="card-icon">02</span>
              <h3>Seminars</h3>
              <p>
                Focused learning sessions on AI mobility intelligence, traffic analytics, city safety, and responsible
                technology adoption.
              </p>
            </article>
            <article className="card product-card">
              <span className="card-icon">03</span>
              <h3>Workshops</h3>
              <p>Hands-on programs where teams explore use cases, data needs, workflows, and deployment plans.</p>
            </article>
          </div>
        </section>

        <section className="split-section">
          <div>
            <p className="eyebrow">How we help</p>
            <h2>From strategic guidance to hands-on learning, we help teams move with clarity.</h2>
          </div>
          <div className="feature-list">
            <div>
              <h3>Consulting for Decisions</h3>
              <p>Clarify goals, use cases, data sources, deployment boundaries, and success measures.</p>
            </div>
            <div>
              <h3>Seminars for Shared Understanding</h3>
              <p>Give stakeholders a clear view of AI mobility tools, benefits, and limitations.</p>
            </div>
            <div>
              <h3>Workshops for Practical Planning</h3>
              <p>Turn ideas into use cases, workflows, requirements, and next steps.</p>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Need guidance on AI mobility intelligence?</h2>
            <p>Tell us about your city, team, audience, or technology learning goals.</p>
          </div>
          <Link className="button primary" href="/contact">
            Contact Us
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
