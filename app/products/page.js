import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";

export const metadata = {
  title: "Products",
  description:
    "Product solutions from Intelligent Systems Innovation for road traffic analytics, foot traffic analytics, and traffic violations detection.",
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="subpage-hero">
          <p className="eyebrow">Products</p>
          <h1>Product solutions for road traffic, foot traffic, and violation detection.</h1>
          <p>
            ISI products use AI-powered analytics to help teams understand movement, count activity, and detect traffic
            violations with practical city intelligence.
          </p>
        </section>

        <section className="section">
          <div className="cards">
            <article className="card product-card">
              <span className="card-icon">01</span>
              <h3>Road Traffic Analytics</h3>
              <p>
                Vehicle classification technology for analyzing cars, buses, trucks, motorcycles, and other road users
                across intersections and corridors.
              </p>
            </article>
            <article className="card product-card">
              <span className="card-icon">02</span>
              <h3>Foot Traffic Analytics</h3>
              <p>People counting technology for measuring pedestrian volume, movement patterns, and public-space activity.</p>
            </article>
            <article className="card product-card">
              <span className="card-icon">03</span>
              <h3>Traffic Violations Detection</h3>
              <p>License plate recognition technology for detecting, reviewing, and reporting traffic violations.</p>
            </article>
          </div>
        </section>

        <section className="split-section">
          <div>
            <p className="eyebrow">Built for city teams</p>
            <h2>Products that turn streets, sidewalks, and intersections into useful intelligence.</h2>
          </div>
          <div className="feature-list">
            <div>
              <h3>Operational Clarity</h3>
              <p>Make vehicle, pedestrian, and violation data easier to interpret and act on.</p>
            </div>
            <div>
              <h3>Human-Centric Safety</h3>
              <p>Support human teams with useful signals and reviewable analytics.</p>
            </div>
            <div>
              <h3>Scalable Deployment</h3>
              <p>Start with focused corridors or intersections and expand as needs grow.</p>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Want to see the product fit?</h2>
            <p>Talk to us about your mobility data, city safety goals, or deployment environment.</p>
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
