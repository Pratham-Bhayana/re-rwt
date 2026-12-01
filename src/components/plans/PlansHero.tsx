import AnimatedGridLines from "@/components/AnimatedGridLines";
import StaggerWords from "@/components/StaggerWords";
import { plansHero } from "@/data/plans";

const headline = plansHero.headline.split(" ");
const description = plansHero.description.split(" ");
const subdescription = plansHero.subdescription.split(" ");

const HERO_BASE_DELAY = 0.18;
const HERO_STAGGER_STEP = 0.055;

function heroDelay(index: number) {
  return `${HERO_BASE_DELAY + index * HERO_STAGGER_STEP}s`;
}

export default function PlansHero() {
  const headlineStart = 2;
  const descriptionStart = headlineStart + headline.length;
  const subStart = descriptionStart + description.length;

  return (
    <section
      className="plans-hero relative flex min-h-[82vh] items-center justify-center overflow-hidden pt-[82px]"
      aria-labelledby="plans-hero-heading"
    >
      <AnimatedGridLines />

      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center px-5 py-16 text-center md:px-8 md:py-20 lg:px-10">
        <p
          className="hero-stagger text-[13px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase md:text-[14px]"
          style={{ animationDelay: heroDelay(0) }}
        >
          {plansHero.eyebrow}
        </p>

        <h1
          id="plans-hero-heading"
          className="mt-5 max-w-[820px] text-[clamp(2.35rem,5.2vw,3.65rem)] leading-[1.06] font-medium tracking-[-0.035em] text-foreground"
        >
          <StaggerWords
            words={headline}
            startIndex={headlineStart}
            delayFn={heroDelay}
          />
        </h1>

        <p className="mt-6 max-w-[700px] text-[clamp(1rem,1.8vw,1.0625rem)] leading-[1.7] font-normal tracking-[0.005em] text-[#5a5a5a]">
          <StaggerWords
            words={description}
            startIndex={descriptionStart}
            delayFn={heroDelay}
          />
        </p>

        <p className="mt-4 max-w-[640px] text-[clamp(0.95rem,1.5vw,1rem)] leading-[1.68] text-[#777]">
          <StaggerWords
            words={subdescription}
            startIndex={subStart}
            delayFn={heroDelay}
          />
        </p>
      </div>
    </section>
  );
}
