import AnimatedGridLines from "@/components/AnimatedGridLines";
import StaggerWords from "@/components/StaggerWords";
import Link from "next/link";

const headline =
  "Building the Digital Backbone of Modern Businesses.".split(" ");

const description =
  "Rise With Tech is a Delhi-based digital technology company helping businesses across India design, build, automate, and scale with websites, software, AI, branding, and enterprise systems.".split(
    " ",
  );

const HERO_BASE_DELAY = 0.18;
const HERO_STAGGER_STEP = 0.055;

function heroDelay(index: number) {
  return `${HERO_BASE_DELAY + index * HERO_STAGGER_STEP}s`;
}

export default function AboutHero() {
  const headlineStart = 2;
  const descriptionStart = headlineStart + headline.length;

  return (
    <section
      className="about-hero relative flex min-h-[88vh] items-center justify-center overflow-hidden pt-[82px]"
      aria-labelledby="about-hero-heading"
    >
      <AnimatedGridLines />

      <div className="relative z-10 mx-auto flex w-full max-w-[860px] flex-col items-center px-5 py-20 text-center md:px-8 lg:px-10">
        <p
          className="hero-stagger text-[13px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase md:text-[14px]"
          style={{ animationDelay: heroDelay(0) }}
        >
          About Rise With Tech
        </p>

        <h1
          id="about-hero-heading"
          className="mt-5 max-w-[780px] text-[clamp(2.35rem,5.2vw,3.75rem)] leading-[1.06] font-medium tracking-[-0.035em] text-foreground"
        >
          <StaggerWords
            words={headline}
            startIndex={headlineStart}
            delayFn={heroDelay}
          />
        </h1>

        <p className="mt-6 max-w-[640px] text-[clamp(1rem,1.8vw,1.0625rem)] leading-[1.7] font-normal tracking-[0.005em] text-[#5a5a5a]">
          <StaggerWords
            words={description}
            startIndex={descriptionStart}
            delayFn={heroDelay}
          />
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="/contact"
            className="hero-stagger inline-flex h-[46px] items-center justify-center rounded-full bg-foreground px-6 text-[14px] font-medium tracking-[0.01em] text-background transition-opacity hover:opacity-85"
            style={{
              animationDelay: heroDelay(descriptionStart + description.length),
            }}
          >
            Work with us
          </Link>
          <Link
            href="/services"
            className="hero-stagger text-[14px] font-normal tracking-[0.01em] text-foreground transition-colors hover:text-foreground/70"
            style={{
              animationDelay: heroDelay(
                descriptionStart + description.length + 1,
              ),
            }}
          >
            Explore our services
          </Link>
        </div>
      </div>
    </section>
  );
}
