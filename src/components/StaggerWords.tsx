import { Fragment } from "react";

type StaggerWordsProps = {
  words: string[];
  startIndex?: number;
  delayFn: (index: number) => string;
  gapClassName?: string;
};

/**
 * Word-stagger animation that keeps real space characters between words
 * so crawlers/screen readers read a normal sentence (not concatenated tokens).
 */
export default function StaggerWords({
  words,
  startIndex = 0,
  delayFn,
  gapClassName = "inline-block",
}: StaggerWordsProps) {
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span
            className={`hero-stagger-word ${gapClassName}`}
            style={{ animationDelay: delayFn(startIndex + index) }}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </>
  );
}
