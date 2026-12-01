"use client";

import Link from "next/link";
import { useState } from "react";

const faqs = [
  {
    question: "What services does Rise With Tech offer?",
    answer:
      "Websites, custom software, ERP, CMS/admin panels, AI automation, FinTech platforms, mobile apps, branding, digital marketing, and hosting/maintenance — delivered by one Delhi-based team across India.",
  },
  {
    question: "How much do websites and apps cost in India?",
    answer:
      "Starter websites begin at ₹25,000. Growth websites with CMS start at ₹75,000. App MVPs start at ₹2,50,000. Full package details are on our Plans pages.",
  },
  {
    question: "Can you integrate AI into our existing systems?",
    answer:
      "Yes. We assess workflows and build chatbots and automations that connect to your website, CRM, or admin tools without disrupting day-to-day operations.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. Care plans start at ₹25,000/month for maintenance, updates, backups, and technical support so products stay fast and secure.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A marketing website often takes 4–6 weeks. Custom software or AI solutions commonly run 8–16 weeks. We share milestones before work begins.",
  },
  {
    question: "Do you only serve Delhi NCR?",
    answer:
      "No. We are based in Delhi and deliver to businesses across India through remote collaboration and clear communication in IST.",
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
            <Link href="/contact" className="faq-contact-button">
              Schedule a call
            </Link>
            <div className="faq-contact-divider" />
            <p className="faq-contact-email-label">
              If you prefer email communication
            </p>
            <a href="mailto:sales@risewithtech.com" className="faq-contact-email">
              sales@risewithtech.com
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
