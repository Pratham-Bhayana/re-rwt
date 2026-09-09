import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutNarrative from "@/components/about/AboutNarrative";
import AboutPriorities from "@/components/about/AboutPriorities";
import AboutStory from "@/components/about/AboutStory";
import AboutVision from "@/components/about/AboutVision";
import AboutWhy from "@/components/about/AboutWhy";
import ContactSection from "@/components/ContactSection";
import FooterBanner from "@/components/FooterBanner";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "About — Rise With Tech",
  description:
    "Rise With Tech helps businesses design, build, automate, and scale through websites, software, AI, branding, marketing, and enterprise technology.",
  openGraph: {
    title: "About — Rise With Tech",
    description:
      "Building the digital backbone of modern businesses with websites, software, AI, branding, marketing, and enterprise technology.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutNarrative />
        <AboutVision />
        <AboutStory />
        <AboutWhy />
        <AboutPriorities />
        <FooterBanner />
        <ContactSection />
      </main>
    </>
  );
}
