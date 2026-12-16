import type { Metadata } from "next";
import Image from "next/image";
import FeedbackForm from "@/components/feedback/FeedbackForm";

export const metadata: Metadata = {
  title: "Share your feedback | Rise With Tech",
  description: "Tell us how we did. Your feedback helps Rise With Tech improve every project.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/feedback" },
  openGraph: {
    type: "website",
    url: "/feedback",
    siteName: "Rise With Tech",
    title: "Share your feedback | Rise With Tech",
    description: "Tell us how we did. It takes under a minute.",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Rise With Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Share your feedback | Rise With Tech",
    description: "Tell us how we did. It takes under a minute.",
    images: ["/og-default.png"],
  },
};

export default function FeedbackPage() {
  return (
    <main
      className="min-h-dvh bg-[#f5f5f7] px-4 py-8 sm:py-12"
      style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}
    >
      <div className="mx-auto w-full max-w-[480px]">
        <div className="flex justify-center">
          <Image src="/logo.png" alt="Rise With Tech" width={160} height={52} priority className="h-9 w-auto" />
        </div>

        <div className="mt-6 rounded-[24px] bg-white p-5 shadow-[0_0_0_1px_rgba(10,10,20,0.06),0_24px_60px_-28px_rgba(20,10,40,0.28)] sm:p-7">
          <h1 className="text-[1.6rem] leading-[1.15] font-semibold tracking-[-0.04em] text-[#0a0a0c]">Share your feedback</h1>
          <p className="mt-2 mb-6 text-[14.5px] leading-[1.6] text-[#52525b]">
            It takes under a minute and helps us build better for you.
          </p>
          <FeedbackForm />
        </div>

        <p className="mt-6 text-center text-[12px] text-[#71717a]">
          © {new Date().getFullYear()} Rise With Tech · New Delhi, India
        </p>
      </div>
    </main>
  );
}
