"use client";

import { FormEvent, useState } from "react";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  website: string;
};

const INITIAL_STATE: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
  website: "",
};

type ContactFormProps = {
  variant?: "default" | "minimal";
};

export function ContactForm({ variant = "default" }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error || "Envoi impossible");
      }

      setForm(INITIAL_STATE);
      setStatus("success");
      setFeedback("Merci, votre message a bien ete envoye.");
      return;
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue, merci de reessayer.",
      );
    }
  }

  return (
    <form className={`contact-form ${variant === "minimal" ? "is-minimal" : ""}`} onSubmit={onSubmit}>
      <div className="field-grid">
        <label>
          Prenom
          <input
            required
            value={form.firstName}
            onChange={(event) =>
              setForm((current) => ({ ...current, firstName: event.target.value }))
            }
            name="firstName"
            autoComplete="given-name"
          />
        </label>
        <label>
          Nom de famille
          <input
            required
            value={form.lastName}
            onChange={(event) =>
              setForm((current) => ({ ...current, lastName: event.target.value }))
            }
            name="lastName"
            autoComplete="family-name"
          />
        </label>
      </div>

      <label>
        E-mail
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) =>
            setForm((current) => ({ ...current, email: event.target.value }))
          }
          name="email"
          autoComplete="email"
        />
      </label>

      <label>
        Message
        <textarea
          required
          minLength={10}
          value={form.message}
          onChange={(event) =>
            setForm((current) => ({ ...current, message: event.target.value }))
          }
          name="message"
          rows={6}
        />
      </label>

      <label className="hp-field" aria-hidden="true">
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) =>
            setForm((current) => ({ ...current, website: event.target.value }))
          }
          name="website"
        />
      </label>

      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Envoi..." : "Envoyer"}
      </button>

      {feedback ? <p className={`form-feedback ${status}`}>{feedback}</p> : null}
    </form>
  );
}
