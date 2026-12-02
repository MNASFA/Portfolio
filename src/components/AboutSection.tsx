import { ArrowUpRight, Code2, Download, GraduationCap, Layers, MapPin } from 'lucide-react';

interface AboutSectionProps {
  onOpenContact: () => void;
  onDownloadCV: () => void;
}

const QUICK_FACTS = [
  { label: 'Location', value: 'Casablanca / Khouribga' },
  { label: 'School', value: '1337 Coding School (42)' },
  { label: 'Credential', value: 'Software Dev Diploma' },
  { label: 'Availability', value: 'Internship · 2025/2026' },
];

const PILLARS = [
  {
    icon: GraduationCap,
    title: '42 Peer-to-Peer Rigor',
    text: 'Autonomous problem solving, strict code reviews, and strong C/Unix foundations.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Ownership',
    text: 'Comfortable bridging responsive React UIs with clean backend APIs and databases.',
  },
  {
    icon: Code2,
    title: 'Maintainable Craft',
    text: 'Focused on readable architecture, performance, and thoughtful user details.',
  },
];

export default function AboutSection({ onOpenContact, onDownloadCV }: AboutSectionProps) {
  return (
    <section id="about" className="relative border-b border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff6a2b] uppercase">
              01 // About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Background &amp; Engineering Mindset
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-500">
            Combining formal software training with 1337&apos;s project-driven culture to build
            dependable web products.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Moody Studio Visual + Scannable Facts */}
          <div className="space-y-4 lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/workspace.png"
                  alt="Dark minimalist developer desk lit with warm orange accent light"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/25 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#09090b]/80 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-semibold text-white">Houssam Mnasfa</p>
                  <p className="flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                    <MapPin className="h-3 w-3 text-[#ff4d00]" />
                    Casablanca, Morocco · 24 y/o
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300">
                  Available
                </span>
              </div>
            </div>

            {/* 2x2 Quick Facts Grid */}
            <div className="grid grid-cols-2 gap-3">
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/[0.07] bg-[#111114]/90 px-4 py-3.5 transition-colors hover:border-white/[0.14]"
                >
                  <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Narrative + Pillars + CTAs */}
          <div className="lg:col-span-7">
            {/* Signature Tagline Elevated */}
            <blockquote className="mb-6 border-l-2 border-[#ff4d00] pl-5">
              <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                &ldquo;Click. Code. <span className="text-[#ff4d00]">Create.</span>&rdquo;
              </p>
            </blockquote>

            <div className="space-y-4 text-base leading-relaxed text-zinc-400">
              <p>
                I&apos;m Houssam, a 24-year-old full-stack developer from{' '}
                <span className="text-zinc-200">Casablanca, Morocco</span>, currently advancing my
                software engineering skills at{' '}
                <span className="text-zinc-200">1337 Khouribga (42 Network)</span>. With a diploma
                in software development and hands-on training across both front-end interfaces and
                back-end systems, I love turning complex ideas into fast, intuitive digital
                products.
              </p>
              <p>
                My journey started with curiosity about how modern web applications work under the
                hood and grew into a disciplined commitment to clean code and thoughtful user
                experience. Right now, I&apos;m seeking a{' '}
                <span className="font-medium text-zinc-100">
                  Software Engineering Intern
                </span>{' '}
                where I can contribute from day one, learn from experienced engineers, and help ship
                meaningful software.
              </p>
            </div>

            {/* Three Engineering Value Pillars */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-white/[0.07] bg-[#111114]/80 p-4 transition-colors hover:border-[#ff4d00]/30"
                  >
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-[#ff4d00]/20 bg-[#ff4d00]/10 text-[#ff6a2b]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{pillar.text}</p>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#ff4d00] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#ff5f1a]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onDownloadCV}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-100 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-[#ff4d00]" />
                <span>Download CV</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
