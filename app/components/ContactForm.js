"use client";

export default function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("Thanks. Replace this demo form with Formspree, Vercel Functions, or your email tool.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input type="text" name="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="you@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" placeholder="Tell us about your project" />
      </label>
      <button className="button primary" type="submit">
        Send Message
      </button>
    </form>
  );
}
