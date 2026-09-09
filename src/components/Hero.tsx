import Link from "next/link";
import AnimatedGridLines from "./AnimatedGridLines";

const headline =
  "Everything You Need to Build a Modern Business.".split(" ");

const description =
  "Whether you need a website, custom software, AI automation, branding, digital marketing, mobile applications, or enterprise technology, you'll find it here.".split(
    " ",
  );

const HERO_BASE_DELAY = 0.42;
const HERO_STAGGER_STEP = 0.065;

function heroDelay(index: number) {
  return `${HERO_BASE_DELAY + index * HERO_STAGGER_STEP}s`;
}

export default function Hero() {
  const headlineStart = 0;
  const descriptionStart = headlineStart + headline.length;

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-[84px]">
      <AnimatedGridLines />

      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center px-6 py-20 text-center md:px-8">
        <h1 className="max-w-[780px] text-[clamp(2.5rem,5.8vw,4rem)] leading-[1.06] font-medium tracking-[-0.035em] text-foreground">
          {headline.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="hero-stagger-word mr-[0.28em] inline-block"
              style={{ animationDelay: heroDelay(headlineStart + index) }}
            >
              {word}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[580px] text-[clamp(1rem,1.8vw,1.0625rem)] leading-[1.7] font-normal tracking-[0.005em] text-[#5a5a5a]">
          {description.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="hero-stagger-word mr-[0.24em] inline-block"
              style={{ animationDelay: heroDelay(descriptionStart + index) }}
            >
              {word}
            </span>
          ))}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="#contact"
            className="hero-stagger inline-flex h-[46px] items-center justify-center rounded-full bg-foreground px-6 text-[14px] font-medium tracking-[0.01em] text-background transition-opacity hover:opacity-85"
            style={{
              animationDelay: heroDelay(descriptionStart + description.length),
            }}
          >
            Work with us
          </Link>
        </div>
      </div>
    </section>
  );
}
