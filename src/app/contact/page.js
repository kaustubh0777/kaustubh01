"use client";

import { useState } from "react";
import { FiMail, FiArrowRight } from "react-icons/fi";
import { profile } from "../profile";
import { SocialLinks } from "../(components)/PortfolioSections";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  async function sendEmail(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!key) {
      const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app can send the prepared message.");
      return;
    }
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: key }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission failed");
      setStatus("Message sent. Thank you for reaching out!");
      form.reset();
    } catch {
      setStatus("Unable to send the message. Please use the direct email link.");
    } finally {
      setLoading(false);
    }
  }

  return <main id="main-content" className="shell">
    <header className="page-heading"><p className="eyebrow">Get in touch</p><h1>Let’s talk AI engineering.</h1><p>I’m open to AI Engineer, Generative AI Engineer and LLM application development opportunities. Reach out about a role or a collaboration.</p></header>
    <div className="contact-grid">
      <section className="premium-card"><h2>Contact details</h2><p>Connect with me directly by email or LinkedIn.</p><a className="secondary-button" href={`mailto:${profile.email}`}><FiMail /> {profile.email}</a><SocialLinks /></section>
      <form className="premium-card contact-form" onSubmit={sendEmail}><h2>Send a message</h2>
        <div><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required placeholder="Your name" /></div>
        <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div>
        <div><label htmlFor="subject">Subject</label><input id="subject" name="subject" required placeholder="AI engineering opportunity" /></div>
        <div><label htmlFor="message">Message</label><textarea id="message" name="message" rows={5} required placeholder="Tell me about the role or project." /></div>
        <button type="submit" disabled={loading} className="primary-button">{loading ? "Sending…" : key ? "Send message" : "Open email draft"} <FiArrowRight /></button>
        {status && <p role="status" className="mt-4 text-sm">{status}</p>}
      </form>
    </div>
  </main>;
}
