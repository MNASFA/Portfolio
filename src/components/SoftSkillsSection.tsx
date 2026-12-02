import {
  Clock,
  MessageSquare,
  Palette,
  Puzzle,
  RefreshCw,
  Users,
} from 'lucide-react';

const SOFT_SKILLS = [
  {
    index: '01',
    title: 'Time Management',
    icon: Clock,
    tag: 'Sprint & Deadline Discipline',
    description:
      'Prioritizing tasks, breaking down milestones, and delivering clean work on schedule without cutting corners on code quality.',
  },
  {
    index: '02',
    title: 'Creativity',
    icon: Palette,
    tag: 'Product-Minded UI Craft',
    description:
      'Designing thoughtful web interfaces and finding inventive ways to balance visual polish, accessibility, and engineering clarity.',
  },
  {
    index: '03',
    title: 'Adaptability',
    icon: RefreshCw,
    tag: 'Fast Stack Onboarding',
    description:
      'Picking up unfamiliar frameworks, tools, and codebases quickly—honed through 1337 self-directed projects and shifting requirements.',
  },
  {
    index: '04',
    title: 'Team Collaboration',
    icon: Users,
    tag: 'Peer Reviews & Shared Goals',
    description:
      'Working smoothly with cross-functional teammates, welcoming constructive code reviews, and contributing reliably in fast-paced environments.',
  },
  {
    index: '05',
    title: 'Clear Communication',
    icon: MessageSquare,
    tag: 'Async Docs & Alignment',
    description:
      'Explaining technical decisions clearly, documenting progress concisely, and asking the right questions early to unblock delivery.',
  },
  {
    index: '06',
    title: 'Problem Solving',
    icon: Puzzle,
    tag: 'Root-Cause Debugging',
    description:
      'Deconstructing tough bugs and architectural challenges methodically to ship practical, maintainable solutions under real constraints.',
  },
];

export default function SoftSkillsSection() {
  return (
    <section id="soft-skills" className="relative border-b border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff6a2b] uppercase">
              02 // How I Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Soft Skills
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-500">
            Technical depth matters, but strong internships succeed on communication, ownership,
            and how reliably you collaborate with a team.
          </p>
        </div>

        {/* Architectural 3x2 Dark Card Grid (Replaces Solid Orange Wall) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOFT_SKILLS.map((skill) => {
            const Icon = skill.icon;
            return (
              <article
                key={skill.index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4d00]/40 hover:bg-[#141418]"
              >
                {/* Subtle Top Hover Spotlight */}
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20"
                  style={{ background: '#ff4d00' }}
                />

                <div>
                  {/* Icon + Index Row */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff4d00]/20 bg-[#ff4d00]/10 text-[#ff6a2b] transition-colors duration-300 group-hover:border-[#ff4d00]/45 group-hover:bg-[#ff4d00] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-zinc-600 transition-colors group-hover:text-[#ff6a2b]">
                      {skill.index}
                    </span>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                    {skill.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {skill.description}
                  </p>
                </div>

                {/* Grounded Context Tag (Replaces Repetitive "Let's Talk ->") */}
                <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]/80" />
                  <span className="font-mono text-[11px] text-zinc-400">{skill.tag}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
