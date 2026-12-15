import { Section } from '@/components/section';

export function About() {
  return (
    <Section name="About">
      <Section.Reveal className="flex flex-col gap-3">
        <p>
          I am a born and raised Italian software engineer who tries to make the www a better place.
        </p>
        <p>
          Over time, I moved from crafting interfaces to designing what sits behind them: scalable
          frontend architectures and the platforms they run on. I do my best work where things get
          complex and structure starts to matter.
        </p>
        <p>
          I care about developer experience and code that ages well. AI is part of how I work, and I
          use it like any other tool, with clear rules and output a person can review. My goal is
          simple: build software that scales and help teams move faster with confidence.
        </p>
        <p>
          Today I work independently with companies in Italy and abroad, helping their products
          grow, from the frontend down to the platform underneath.
        </p>
      </Section.Reveal>
    </Section>
  );
}
