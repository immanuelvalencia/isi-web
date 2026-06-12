import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Header from "../components/Header";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Intelligent Systems Innovation about AI-powered mobility intelligence, traffic analytics, and safety systems.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="subpage-hero">
          <p className="eyebrow">Contact Us</p>
          <h1>Talk to us about intelligent mobility and safety systems.</h1>
          <p>Tell us about your city, campus, road network, pedestrian environment, or traffic analytics goals.</p>
        </section>

        <section className="contact-section">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2>Share what you want to understand, detect, or improve.</h2>
            <p>Replace the sample contact details with your real company email, phone number, and address before publishing.</p>
            <div className="contact-details">
              <a href="mailto:hello@example.com">hello@example.com</a>
              <a href="tel:+10000000000">+1 000 000 0000</a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
