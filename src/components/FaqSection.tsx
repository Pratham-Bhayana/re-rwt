"use client";

import Link from "next/link";
import { useState } from "react";

const faqs = [
  {
    question: "What services does Rise With Tech offer?",
    answer:
      "We provide end-to-end digital solutions including web development, custom software, AI automation, cloud hosting, maintenance, branding, and digital marketing — everything your business needs to grow in the AI era.",
  },
  {
    question: "Can you integrate AI into our existing systems?",
    answer:
      "Yes. We assess your current workflows and build AI automations, chatbots, and intelligent tools that plug into your existing software, CRM, or internal platforms without disrupting day-to-day operations.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Absolutely. We provide continuous maintenance, cloud reliability monitoring, security updates, and evolving strategies so your product stays fast, secure, and competitive long after go-live.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines depend on scope — a marketing website may take 4–6 weeks, while custom software or AI solutions can run 8–16 weeks. We share a clear roadmap and milestones before any work begins.",
  },
  {
    question: "Do you work with startups and enterprises?",
    answer:
      "We partner with growing businesses, established enterprises, and technology-focused companies across industries — from FinTech and HealthTech to e-commerce, SaaS, and professional services.",
  },
  {
    question: "What makes RWT different from other agencies?",
    answer:
      "We combine modern development with practical AI implementation under one roof. You get a single partner for design, build, automation, hosting, and growth — not a patchwork of vendors.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faqs"
      className="faq-section bg-[#f7f7f7] py-20 md:py-24 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16">
        <p className="faq-eyebrow text-[13px] font-medium tracking-[0.16em] uppercase md:text-[14px]">
          FAQs
        </p>
        <h2
          id="faq-heading"
          className="mt-3 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-foreground"
        >
          Questions and answers
        </h2>

        <div className="faq-layout mt-12 md:mt-14 lg:mt-16">
          <aside className="faq-contact-card">
            <p className="faq-contact-label">Have more questions?</p>
            <p className="faq-contact-text">
              Your business deserves technology that actually delivers.
              Let&apos;s start with a conversation.
            </p>
            <Link href="#contact" className="faq-contact-button">
              Schedule a call
            </Link>
            <div className="faq-contact-divider" />
            <p className="faq-contact-email-label">
              If you prefer email communication
            </p>
            <a href="mailto:hello@risewithtech.com" className="faq-contact-email">
              hello@risewithtech.com
            </a>
          </aside>

          <div className="faq-panel">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={faq.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="faq-question">{faq.question}</span>
                    <span
                      className={`faq-icon ${isOpen ? "faq-icon-open" : ""}`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`faq-answer-wrap ${isOpen ? "faq-answer-wrap-open" : ""}`}
                  >
                    <p className="faq-answer">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
