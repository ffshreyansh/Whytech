"use client";

import { useState } from "react";
import Button from "./Button";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          interest: formData.get("interest"),
          project: formData.get("project"),
          call: formData.has("call"),
          website: formData.get("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "We couldn't send your inquiry. Please try again later.");
        return;
      }

      form.reset();
      setMessage(result.message);
    } catch {
      setMessage("We couldn't confirm your inquiry was sent. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" maxLength={100} required />
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required />
      <label htmlFor="interest">What do you need?</label>
      <select id="interest" name="interest" defaultValue="">
        <option value="">Choose an option</option>
        <option>SEO</option>
        <option>Shopify development</option>
        <option>Shopify app</option>
        <option>SaaS or MVP</option>
        <option>Something else</option>
      </select>
      <label htmlFor="project">About your project</label>
      <textarea id="project" name="project" rows="5" maxLength={5000} required />
      <label className="check">
        <input type="checkbox" name="call" /> I&apos;d like a call to discuss this
      </label>
      <div hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <Button type="submit" disabled={sending}>{sending ? "Sending..." : "Send inquiry"}</Button>
      <p className="form-message" role="status">
        {message}
      </p>
    </form>
  );
}
