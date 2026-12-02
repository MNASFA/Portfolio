import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GitBranch,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenContact: () => void;
  onDownloadCV: () => void;
}

type DossierTab = 'internship' | 'profile' | 'stack';

const CV_URL = 'https://drive.google.com/file/d/1cP8gQpSVFpkNgHVLf0Jq4dJE31W_l9EA/view?usp=sharing';

export default function HeroSection({ onOpenContact, onDownloadCV }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>('internship');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const email = 'houssammnasfa2@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback silently if clipboard is unavailable in preview iframe
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleDownloadCV = () => {
    if (onDownloadCV) {
      onDownloadCV();
      return;
    }
    window.open(CV_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.06]">
      {/* Subtle Architectural Background */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black_30%,transparent_100%)]" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full opacity-[0.12] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #ff4d00 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Internship-Focused Positioning */}
          <div className="lg:col-span-7">
            {/* Availability Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#ff4d00]/25 bg-[#ff4d00]/[0.08] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-zinc-100">
                Seeking Software Engineering Internship
              </span>
              <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
              <span className="hidden font-mono text-xs text-[#ff7c43] sm:inline-block">
                4–6 Months · Immediate
              </span>
            </div>

            {/* Eyebrow */}
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-zinc-400 uppercase">
              Software engineering student · 1337 Khouribga (42 Network)
            </p>

            {/* Headline */}
            <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#f4f4f6] sm:text-5xl lg:text-[3.75rem]">
              <span className="block text-zinc-300">Hello, I&apos;m</span>
              <span className="mt-1 block">
                Houssam{' '}
                <span className="bg-gradient-to-r from-[#ff4d00] via-[#ff6a2b] to-[#ff8a4c] bg-clip-text text-transparent">
                  Mnasfa
                </span>
                <span className="text-[#ff4d00]">.</span>
              </span>
            </h1>

            {/* Value Proposition Copy */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Software engineering student at{' '}
              <span className="font-medium text-zinc-100">1337 Khouribga</span> with a diploma in
              software development. From low-level systems and{' '}
              <span className="font-medium text-zinc-100">containers</span> to full-stack web apps, I enjoy
              solving tough problems with clean code and am eager to step into an{' '}
              <span className="font-medium text-zinc-100">internship</span> role.
            </p>
            {/* Quick Location / Mode Strip */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#ff4d00]" />
                Casablanca &amp; Khouribga, Morocco
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#ff4d00]" />
                On-site · Hybrid · Remote
              </span>
            </div>

            {/* Primary CTA Cluster */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#ff4d00] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(255,77,0,0.65)] transition-all duration-200 hover:bg-[#ff5f1a] hover:shadow-[0_0_36px_-6px_rgba(255,77,0,0.8)]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={handleDownloadCV}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-100 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4 text-[#ff4d00]" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.07] bg-transparent px-4 py-3.5 font-mono text-xs text-zinc-400 transition-colors hover:border-white/15 hover:text-zinc-100"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Icon Row */}
            <div className="mt-7 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                Find me on
              </span>
              <span className="h-[1px] w-6 bg-white/10" />
              <div className="flex items-center gap-2">
                <SocialButton href="https://github.com/MNASFA" label="GitHub">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </SocialButton>

                <SocialButton href="https://www.linkedin.com/in/houssam-mnasfa-80056b247/" label="LinkedIn">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </SocialButton>

                <SocialButton href="https://www.instagram.com/houssa_mn/" label="Instagram">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </SocialButton>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Dossier (Replaces Clipart) */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Ambient Card Glow */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-[#ff4d00]/30 via-white/[0.06] to-transparent opacity-60 blur-[1px]" />

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]/95 shadow-2xl shadow-black/60 backdrop-blur-md">
                {/* Window Top Chrome */}
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff4d00]/80" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                    <Terminal className="h-3 w-3 text-[#ff4d00]" />
                    <span>houssam@1337:~/portfolio</span>
                  </div>
                  <span className="rounded bg-[#ff4d00]/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#ff7c43]">
                    42 MA
                  </span>
                </div>

                {/* File Tabs */}
                <div className="flex border-b border-white/[0.06] bg-[#0c0c0f] px-2 pt-2 font-mono text-xs">
                  {(
                    [
                      { id: 'internship', label: 'internship.json' },
                      { id: 'profile', label: 'profile.ts' },
                      { id: 'stack', label: 'stack.sh' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`cursor-pointer rounded-t-lg px-3 py-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-t border-r border-l border-white/[0.08] bg-[#111114] text-white'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <span
                        className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${
                          activeTab === tab.id ? 'bg-[#ff4d00]' : 'bg-zinc-600'
                        }`}
                      />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Code Viewport */}
                <div className="min-h-[268px] p-5 font-mono text-[12.5px] leading-relaxed">
                  {activeTab === 'internship' && (
                    <div className="space-y-1">
                      <CodeLine n={1}>
                        <span className="text-zinc-500">{'{'}</span>
                      </CodeLine>
                      <CodeLine n={2}>
                        <span className="pl-3 text-zinc-400">&quot;status&quot;</span>
                        <span className="text-zinc-500">: </span>
                        <span className="text-emerald-400">&quot;Open to Internship&quot;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={3}>
                        <span className="pl-3 text-zinc-400">&quot;role&quot;</span>
                        <span className="text-zinc-500">: [</span>
                        <span className="text-[#ff7c43]">&quot;Software engineering&quot;</span>
                        <span className="text-zinc-500">],</span>
                      </CodeLine>
                      <CodeLine n={4}>
                        <span className="pl-3 text-zinc-400">&quot;school&quot;</span>
                        <span className="text-zinc-500">: </span>
                        <span className="text-zinc-200">&quot;1337 Khouribga (42)&quot;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={5}>
                        <span className="pl-3 text-zinc-400">&quot;duration&quot;</span>
                        <span className="text-zinc-500">: </span>
                        <span className="text-zinc-200">&quot;4 to 6 months&quot;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={6}>
                        <span className="pl-3 text-zinc-400">&quot;location&quot;</span>
                        <span className="text-zinc-500">: </span>
                        <span className="text-zinc-200">&quot;Casablanca / Remote&quot;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={7}>
                        <span className="pl-3 text-zinc-400">&quot;languages&quot;</span>
                        <span className="text-zinc-500">: [</span>
                        <span className="text-zinc-300">&quot;EN&quot;</span>
                        <span className="text-zinc-500">, </span>
                        <span className="text-zinc-300">&quot;FR&quot;</span>
                        <span className="text-zinc-500">, </span>
                        <span className="text-zinc-300">&quot;AR&quot;</span>
                        <span className="text-zinc-500">]</span>
                      </CodeLine>
                      <CodeLine n={8}>
                        <span className="text-zinc-500">{'}'}</span>
                      </CodeLine>
                    </div>
                  )}

                  {activeTab === 'profile' && (
                    <div className="space-y-1">
                      <CodeLine n={1}>
                        <span className="text-[#ff6a2b]">export const</span>{' '}
                        <span className="text-zinc-100">developer</span>{' '}
                        <span className="text-zinc-500">= {'{'}</span>
                      </CodeLine>
                      <CodeLine n={2}>
                        <span className="pl-3 text-zinc-400">name:</span>{' '}
                        <span className="text-zinc-200">&apos;Houssam Mnasfa&apos;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={3}>
                        <span className="pl-3 text-zinc-400">education:</span>{' '}
                        <span className="text-zinc-200">&apos;1337 · Software Dev Diploma&apos;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={4}>
                        <span className="pl-3 text-zinc-400">methodology:</span>{' '}
                        <span className="text-[#ff7c43]">&apos;Peer-to-Peer Learning&apos;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={5}>
                        <span className="pl-3 text-zinc-400">mindset:</span>{' '}
                        <span className="text-zinc-200">&apos;Clean code &amp; crisp UX&apos;</span>
                        <span className="text-zinc-500">,</span>
                      </CodeLine>
                      <CodeLine n={6}>
                        <span className="pl-3 text-zinc-400">readyToShip:</span>{' '}
                        <span className="text-emerald-400">true</span>
                      </CodeLine>
                      <CodeLine n={7}>
                        <span className="text-zinc-500">{'};'}</span>
                      </CodeLine>
                    </div>
                  )}

                  {activeTab === 'stack' && (
                    <div className="space-y-2.5 text-xs">
                      <p className="text-zinc-500">
                        <span className="text-[#ff4d00]">$</span> ./inspect-skills.sh --core
                      </p>
                      <div className="space-y-2 pt-1">
                        <StackRow group="FRONTEND" items="React, JavaScript, Tailwind CSS, HTML5, CSS3" />
                        <StackRow group="BACKEND" items="NODE.js, Express.js, REST APIs" />
                        <StackRow group="SYSTEMS" items="C, C++, Unix / Linux, Shell, Docker" />
                        <StackRow group="WORKFLOW" items="Git &amp; GitHub" />
                      </div>
                      <p className="pt-1 text-emerald-400">
                        ✓ Ready for production codebases &amp; fast onboarding
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Status Bar */}
                <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0c0c0f] px-4 py-2.5 font-mono text-[11px] text-zinc-500">
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <GitBranch className="h-3 w-3 text-[#ff4d00]" />
                    main · internship-ready
                  </span>
                  <span>UTF-8 · 1337</span>
                </div>
              </div>

              {/* Compact Highlights Row Under Terminal */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.07] bg-[#111114]/90 px-4 py-3">
                  <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Current School
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-zinc-100">
                    1337 Khouribga
                  </p>
                  <p className="text-xs text-zinc-500">42 Network Curriculum</p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#111114]/90 px-4 py-3">
                  <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    Target Role
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-zinc-100">
                   Software Engineering Intern
                  </p>
                  <p className="text-xs text-zinc-500">Web, Systems & Backend</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function CodeLine({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="w-4 shrink-0 text-right text-zinc-600 select-none">{n}</span>
      <div className="min-w-0 break-words">{children}</div>
    </div>
  );
}

function StackRow({ group, items }: { group: string; items: string }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
      <span className="w-20 shrink-0 text-[11px] font-semibold text-[#ff6a2b]">{group}</span>
      <span className="text-zinc-300">{items}</span>
    </div>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-all duration-200 hover:border-[#ff4d00]/45 hover:bg-[#ff4d00]/10 hover:text-[#ff6a2b]"
    >
      {children}
    </a>
  );
}
