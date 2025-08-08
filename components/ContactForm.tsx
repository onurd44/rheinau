"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * Contact form component.
 *
 * Collects user details and message and submits them to the serverless API
 * route for email dispatch. The component provides basic validation and
 * displays success or error feedback messages. It also resets the form on
 * successful submission.
 */
export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Fehler beim Senden der Nachricht.");
      }
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col">
        <label htmlFor="name" className="mb-1 font-medium">
          Ihr Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="email" className="mb-1 font-medium">
          E‑Mail
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="phone" className="mb-1 font-medium">
          Telefonnummer (optional)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="message" className="mb-1 font-medium">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full md:w-auto px-6 py-3 text-white bg-[var(--color-primary)] rounded-md hover:bg-[var(--color-accent)] disabled:opacity-50"
      >
        {status === "sending" ? "Wird gesendet…" : "Nachricht senden"}
      </button>
      {status === "success" && (
        <p className="text-green-600 mt-2">Vielen Dank! Ihre Nachricht wurde erfolgreich versendet.</p>
      )}
      {status === "error" && errorMsg && (
        <p className="text-red-600 mt-2">{errorMsg}</p>
      )}
    </form>
  );
}