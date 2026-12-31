"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = { ok: boolean; message: string } | null;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus({ ok: true, message: "Message Sent Successfully!" });
    } catch {
      setStatus({
        ok: false,
        message: `Message could not be sent. Please call ${site.phoneDisplay}.`,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form id="contactForm" className="wow fadeInUp" data-wow-delay="0.5s" onSubmit={onSubmit}>
      <div className="row">
        <div className="form-group col-md-6 mb-4">
          <input type="text" name="fname" className="form-control" placeholder="First Name" aria-label="First Name" required />
        </div>
        <div className="form-group col-md-6 mb-4">
          <input type="text" name="lname" className="form-control" placeholder="Last Name" aria-label="Last Name" required />
        </div>
        <div className="form-group col-md-6 mb-4">
          <input type="email" name="email" className="form-control" placeholder="Email Address" aria-label="Email Address" required />
        </div>
        <div className="form-group col-md-6 mb-4">
          <input type="tel" name="phone" className="form-control" placeholder="Phone No" aria-label="Phone No" required />
        </div>
        <div className="form-group col-md-12 mb-4">
          <textarea name="message" className="form-control" rows={5} placeholder="Message" aria-label="Message" required />
        </div>
        <div className="col-lg-12">
          <div className="contact-form-btn">
            <button type="submit" className="btn-default" disabled={sending}>
              {sending ? "sending..." : "submit message"}
            </button>
            <div
              role="status"
              className={`form-status h3 ${status?.ok ? "text-success" : "text-danger"}`}
            >
              {status?.message}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
