import { Section } from '@/components/section';

const skills = [
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Node.js',
  'Rust',
  'Frontend Architecture',
  'System Design',
  'Design Systems',
  'UX/UI',
  'Design Engineering',
  'Microfrontends',
  'API Design',
  'Monorepos',
  'Fastify',
  'PostgreSQL',
  'AWS',
  'Docker',
  'Infrastructure as Code',
  'CI/CD',
  'TDD',
  'DevEx',
  'AI Engineering',
  'Graph Engineering',
  'Context Engineering',
  'MCP',
  'Coding Harnesses',
];

export function Skills() {
  return (
    <Section name="Skills">
      <Section.Reveal>
        <ul className="relative flex shrink-0 grow basis-0 flex-wrap content-center items-center justify-start gap-3">
          {skills.map((skill) => (
            <li
              key={skill}
              className="border-primary relative flex items-center gap-2.5 rounded-lg border border-b-2 px-3 pt-1 pb-1.25 text-base leading-5 font-normal whitespace-nowrap"
            >
              {skill}
            </li>
          ))}
        </ul>
      </Section.Reveal>
    </Section>
  );
}
