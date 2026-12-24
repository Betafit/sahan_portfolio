"use client";

import { useState, type FormEvent } from "react";

// Web3Forms sends each enquiry to the email address the key was created with.
// The key is meant to be public (it can only send to that one inbox), so it is
// safe for it to be in the browser. Set it as NEXT_PUBLIC_WEB3FORMS_KEY.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ interests, siteName }: { interests: string[]; siteName: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Hidden field that only spam bots fill in
    if (data.botcheck) {
      setStatus("sent");
      return;
    }
    if (!ACCESS_KEY) {
      setStatus("error");
      setError("The form isn't connected yet. Please email directly instead.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New enquiry: ${data.interest} from ${data.name}`,
          from_name: `${siteName} website`,
          name: data.name,
          email: data.email,
          interest: data.interest,
          message: data.message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <p className="display" style={{ fontSize: 40 }}>Thanks!</p>
        <p>Your message is on its way. I&apos;ll reply within one working day.</p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="row">
        <label>
          Name
          <input name="name" type="text" required maxLength={100} placeholder="Your name" autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required maxLength={200} placeholder="you@email.com" autoComplete="email" />
        </label>
      </div>
      <label>
        I&apos;m interested in
        <select name="interest" defaultValue={interests[0]}>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required maxLength={3000} placeholder="Tell me about your goals" />
      </label>
      <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button type="submit" className="btn btn-accent" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
