"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = [
      String(fields.get("message")).trim(),
      "",
      String(fields.get("name")).trim(),
      String(fields.get("email")).trim(),
    ].join("\r\n");

    window.location.assign(
      `mailto:hello@byurtine.com?subject=BYURTINE%20enquiry&body=${encodeURIComponent(body)}`,
    );
  }

  return (
    <section id="contact" className="contact-form-section spread" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact</h2>
      <form className="contact-form" method="post" onSubmit={openDraft}>
        <label>
          <span className="editorial-label">Name <span className="caption">(optional)</span></span>
          <input name="name" autoComplete="name" maxLength={100} />
        </label>
        <label>
          <span className="editorial-label">Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label className="contact-message">
          <span className="editorial-label">Message</span>
          <textarea name="message" rows={3} required maxLength={1800} />
        </label>
        <div className="contact-form-action">
          <button type="submit" className="text-link" aria-describedby="contact-draft-note">Open email draft <span aria-hidden="true">↗</span></button>
          <p id="contact-draft-note" className="caption">Opens in your email app.</p>
        </div>
      </form>
    </section>
  );
}
