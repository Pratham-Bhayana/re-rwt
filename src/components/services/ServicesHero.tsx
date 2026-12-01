import AnimatedGridLines from "@/components/AnimatedGridLines";
import StaggerWords from "@/components/StaggerWords";

const headline = "IT & Digital Services Built for Modern Businesses.".split(
  " ",
);

const description =
  "From websites and custom software to AI, ERP, branding, and digital marketing — Rise With Tech delivers end-to-end digital services for companies across India.".split(
    " ",
  );

const HERO_BASE_DELAY = 0.18;
const HERO_STAGGER_STEP = 0.055;

function heroDelay(index: number) {
  return `${HERO_BASE_DELAY + index * HERO_STAGGER_STEP}s`;
}

export default function ServicesHero() {
  const headlineStart = 2;
  const descriptionStart = headlineStart + headline.length;

  return (
    <section
      className="services-hero relative flex min-h-[88vh] items-center justify-center overflow-hidden pt-[82px]"
      aria-labelledby="services-hero-heading"
    >
      <AnimatedGridLines />

      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center px-5 py-20 text-center md:px-8 lg:px-10">
        <p
          className="hero-stagger text-[13px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase md:text-[14px]"
          style={{ animationDelay: heroDelay(0) }}
        >
          Rise With Tech Services
        </p>

        <h1
          id="services-hero-heading"
          className="mt-5 max-w-[820px] text-[clamp(2.35rem,5.2vw,3.75rem)] leading-[1.06] font-medium tracking-[-0.035em] text-foreground"
        >
          <StaggerWords
            words={headline}
            startIndex={headlineStart}
            delayFn={heroDelay}
          />
        </h1>

        <p className="mt-6 max-w-[680px] text-[clamp(1rem,1.8vw,1.0625rem)] leading-[1.7] font-normal tracking-[0.005em] text-[#5a5a5a]">
          <StaggerWords
            words={description}
            startIndex={descriptionStart}
            delayFn={heroDelay}
          />
        </p>
      </div>
    </section>
  );
}
