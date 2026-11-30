"use client";

import Link from "next/link";
import BusinessDetails from "@/components/BusinessDetails";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

function ContactEnquiry() {
  const [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);
  // Without JavaScript the browser must not GET-submit personal text into a URL.
  useEffect(() => setReady(true), []);
  const params = useSearchParams();
  const interestMap: Record<string, string> = {
    dealer: "Bulk order enquiry",
    order: "Product or order enquiry",
    Textures: "Textures & finishes",
    "Building materials": "Building materials",
  };
  const selectedInterest =
    interestMap[params.get("interest") || ""] || "General enquiry";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const interest = String(data.get("interest") ?? "General enquiry");
    const requirement = String(data.get("requirement") ?? "").trim();
    if (!requirement || data.get("consent") !== "on") {
      setNotice("Please describe your requirement and confirm the privacy consent.");
      return;
    }
    const message = [
      "Hello Paniar, I would like to make an enquiry.",
      ...(name ? [`Name: ${name}`] : []),
      `Interest: ${interest}`,
      "",
      `Requirement: ${requirement}`,
    ].join("\n");
    window.open(
      `https://wa.me/918968310500?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setNotice(
      "WhatsApp opens in a new tab with your enquiry ready to review. Press Send in WhatsApp to send it. If no tab opens, please allow pop-ups or use the direct WhatsApp link.",
    );
  }

  return (
    <main id="main-content" className="subpage page-shell">
      <header className="page-intro">
        <p className="eyebrow">Contact Paniar</p>
        <h1>Let’s talk materials.</h1>
        <p className="intro-copy">
          Buy directly from Paniar. Tell us which product you want, how many you need and your delivery city. We’ll confirm availability and delivery before you order.
        </p>
      </header>

      <div className="two-column">
        <section className="glass-panel" aria-labelledby="enquiry-title">
          <h2 id="enquiry-title">Make an enquiry</h2>
          <p className="muted" id="form-help">
            Required fields are marked *. This form opens WhatsApp in a new tab;
            your text is shared with WhatsApp when it opens. Paniar receives it only when you press Send there.
          </p>
          <form onSubmit={handleSubmit} aria-describedby="form-help">
            <div className="field">
              <label htmlFor="enquiry-name">Name (optional)</label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="given-name"
                maxLength={100}
              />
            </div>
            <div className="field">
              <label htmlFor="enquiry-interest">I’m interested in</label>
              <select
                key={selectedInterest}
                id="enquiry-interest"
                name="interest"
                defaultValue={selectedInterest}
              >
                <option>Textures &amp; finishes</option>
                <option>Building materials</option>
                <option>Product or order enquiry</option>
                <option>Bulk order enquiry</option>
                <option>General enquiry</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="enquiry-requirement">Your requirement *</label>
              <textarea
                id="enquiry-requirement"
                name="requirement"
                rows={5}
                required
                maxLength={1500}
                aria-describedby="enquiry-privacy"
                placeholder="Which product and quantity do you need? Please do not include sensitive information."
              />
            </div>
            <p className="muted form-privacy" id="enquiry-privacy">Please share only what we need to answer. Do not include payment credentials or identity documents. You can also call or email us.</p>
            <div className="form-consent">
              <input id="enquiry-consent" type="checkbox" name="consent" required aria-describedby="enquiry-privacy" />
              <label htmlFor="enquiry-consent">I agree to share this enquiry with WhatsApp/Meta and let Paniar use it to respond, as explained in the <Link href="/privacy-policy">privacy policy</Link>. This is not marketing consent.</label>
            </div>
            <button type="submit" className="button button-primary" disabled={!ready}>
              <MessageCircle size={18} aria-hidden="true" /> Continue in
              WhatsApp
            </button>
            <noscript><p className="muted">This form needs JavaScript to open WhatsApp safely. Please use the phone or email links below instead.</p></noscript>
            <p className="muted" role="status" aria-live="polite">
              {notice}
            </p>
          </form>
        </section>

        <aside aria-labelledby="direct-contact">
          <h2 id="direct-contact">Connect directly</h2>
          <div className="info-card glass-panel">
            <Mail aria-hidden="true" />
            <h3>Email</h3>
            <a className="text-link" href="mailto:paniar888@gmail.com">
              paniar888@gmail.com
            </a>
          </div>
          <div className="info-card glass-panel">
            <Phone aria-hidden="true" />
            <h3>Pranav Salgotra</h3>
            <p className="muted">Sales &amp; Sourcing Executive</p>
            <a className="text-link" href="tel:+918968310500">
              +91 89683 10500
            </a>
          </div>
          <div className="info-card glass-panel">
            <MessageCircle aria-hidden="true" />
            <h3>WhatsApp</h3>
            <p className="muted">
              Prefer to start with a chat? Open a conversation with Paniar.
            </p>
            <a
              className="button button-glass"
              href="https://wa.me/918968310500"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="muted">
            Get to know{" "}
            <Link href="/about" className="text-link">
              Paniar and our focus
            </Link>
            .
          </p>
        </aside>
      </div>
      <div className="glass-panel legal-copy"><BusinessDetails /></div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main id="main-content" className="subpage page-shell">
          <header className="page-intro"><h1>Contact Paniar</h1><p className="intro-copy">You can contact us by phone or email while the enquiry form loads.</p></header>
          <noscript><p className="muted">The WhatsApp enquiry form requires JavaScript. Please use the contact details below instead.</p></noscript>
          <div className="glass-panel legal-copy"><BusinessDetails /></div>
        </main>
      }
    >
      <ContactEnquiry />
    </Suspense>
  );
}
