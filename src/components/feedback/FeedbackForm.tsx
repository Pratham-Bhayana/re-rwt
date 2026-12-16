"use client";

import { useRef, useState, type FormEvent } from "react";

const field =
  "mt-1.5 w-full rounded-xl bg-white px-3.5 py-3 text-[15px] text-[#0a0a0c] shadow-[0_0_0_1px_rgba(10,10,20,0.12)] outline-none transition-shadow placeholder:text-[#a1a1aa] focus:shadow-[0_0_0_1px_#ff5a3c,0_0_0_4px_rgba(255,90,60,0.15)]";

const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
      <path
        d="m12 2.8 2.77 5.62 6.2.9-4.49 4.37 1.06 6.18L12 16.97 6.46 19.87l1.06-6.18L3.03 9.32l6.2-.9L12 2.8Z"
        fill={filled ? "#ff5a3c" : "none"}
        stroke={filled ? "#ff5a3c" : "#c4c4cc"}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState("");
  const [botField, setBotField] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [renderedAt] = useState(() => Date.now());
  const sending = useRef(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending.current) return;

    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!rating) next.rating = "Pick a rating.";
    if (message.trim().length < 5) next.message = "Tell us a little more.";
    setErrors(next);
    if (Object.keys(next).length) return;

    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/public/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          business: business.trim(),
          rating,
          message: message.trim(),
          pageUrl: window.location.href,
          renderedAt,
          botField,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; errors?: Record<string, string> };
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        sending.current = false;
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      sending.current = false;
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="text-center" role="status">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ecfdf3] text-[#16a34a]">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="mt-4 text-[1.35rem] font-semibold tracking-[-0.03em]">Thank you, {name.trim().split(/\s+/)[0]}!</h2>
        <p className="mt-2 text-[14.5px] leading-[1.6] text-[#52525b]">
          Your feedback has been shared with the Rise With Tech team. We read every response.
        </p>
      </div>
    );
  }

  const shown = hover || rating;

  return (
    <form onSubmit={onSubmit} noValidate>
      <input
        type="text"
        name="botField"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        value={botField}
        onChange={(e) => setBotField(e.target.value)}
      />

      <div className="grid gap-4">
        <label className="text-[13px] font-medium text-[#3f3f46]">
          Your name <span className="text-[#ff5a3c]">*</span>
          <input
            className={field}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            placeholder="e.g. Asha Mehta"
          />
          {errors.name ? <p className="mt-1 text-[12.5px] text-[#dc2626]">{errors.name}</p> : null}
        </label>

        <label className="text-[13px] font-medium text-[#3f3f46]">
          Email <span className="text-[#ff5a3c]">*</span>
          <input
            type="email"
            inputMode="email"
            className={field}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@company.com"
          />
          {errors.email ? <p className="mt-1 text-[12.5px] text-[#dc2626]">{errors.email}</p> : null}
        </label>

        <label className="text-[13px] font-medium text-[#3f3f46]">
          Business name <span className="font-normal text-[#a1a1aa]">(optional)</span>
          <input
            className={field}
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            autoComplete="organization"
            placeholder="Your company or brand"
          />
        </label>

        <fieldset>
          <legend className="text-[13px] font-medium text-[#3f3f46]">
            How was your experience? <span className="text-[#ff5a3c]">*</span>
          </legend>
          <div className="mt-2 flex items-center gap-1" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n > 1 ? "s" : ""} - ${LABELS[n - 1]}`}
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                className="rounded-lg p-0.5 transition-transform active:scale-90"
              >
                <Star filled={n <= shown} />
              </button>
            ))}
            <span className="ml-2 text-[13px] font-medium text-[#52525b]">{shown ? LABELS[shown - 1] : ""}</span>
          </div>
          {errors.rating ? <p className="mt-1 text-[12.5px] text-[#dc2626]">{errors.rating}</p> : null}
        </fieldset>

        <label className="text-[13px] font-medium text-[#3f3f46]">
          Your feedback <span className="text-[#ff5a3c]">*</span>
          <textarea
            className={`${field} resize-y`}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What went well? What could we do better?"
          />
          {errors.message ? <p className="mt-1 text-[12.5px] text-[#dc2626]">{errors.message}</p> : null}
        </label>
      </div>

      <button type="submit" className="lp-btn lp-btn-dark mt-6 !h-12 w-full !text-[15px]" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit feedback"}
      </button>
      {status === "error" ? (
        <p className="mt-3 text-center text-[13px] text-[#dc2626]" role="alert">
          Could not send just now. Please try again or email sale@risewithtech.com.
        </p>
      ) : null}
    </form>
  );
}
