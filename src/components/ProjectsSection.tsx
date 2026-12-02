import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Star } from 'lucide-react';

// Filter buttons for projects
const projectFilters = ['All', 'Web Apps', '1337 / 42', 'Frontend'];

// List of portfolio projects (update links and descriptions here)
const projectsList = [
  {
    id: 'minishell',
    title: '42_minishell',
    category: '1337 / 42',
    featured: true,
    description:
      'A custom Unix shell built from scratch in C at 1337. Implements pipes, redirections, environment variables, signal handling, and built-in commands.',
    tags: ['C', 'Unix', 'Process', 'Pipes', 'Signals'],
    codeUrl: 'https://github.com/MNASFA/minisheell',
  },
  {
    id: 'cub3d',
    title: '42_cub3d',
    category: '1337 / 42',
    featured: true,
    description:
      'A 3D first-person maze renderer inspired by Wolfenstein 3D, built using raycasting algorithms and the MiniLibX graphics library in C.',
    tags: ['C', 'Raycasting', 'MiniLibX', '3D Graphics', 'Math'],
    codeUrl: 'https://github.com/MNASFA/cub3d_workspace',
  },
  {
    id: 'philosophers',
    title: '42_philosophers',
    category: '1337 / 42',
    featured: false,
    description:
      'Classic dining philosophers concurrency problem solved using POSIX threads and mutexes, preventing deadlocks and data races.',
    tags: ['C', 'Threads', 'Mutex', 'Concurrency'],
    codeUrl: 'https://github.com/MNASFA/Philo',
  },
  {
    id: 'pitchmate',
    title: 'PitchMate (ft_transcendence)',
    category: 'Web Apps',
    featured: true,
    description:
      'Full-stack football matchmaking platform with dynamic UI, typed REST APIs, database modeling, and real-time chat, notifications, and WebSockets.',
    tags: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express',
      'Socket.IO',
      'PostgreSQL',
      'Prisma',
      'Zod',
      'Tailwind CSS',
      'Docker',
    ],
    codeUrl: '/',
  },
  {
    id: 'inception',
    title: 'Inception',
    category: '1337 / 42',
    featured: true,
    description:
      'Containerized multi-service infrastructure orchestrated with Docker Compose, administering Nginx, MariaDB, and WordPress in isolated environments.',
    tags: ['Docker', 'Docker Compose', 'Nginx', 'MariaDB', 'WordPress'],
    codeUrl: 'https://github.com/MNASFA/INCEPTION',
  },
  {
    id: 'portfolio',
    title: 'Developer Portfolio',
    category: 'Frontend',
    featured: false,
    description:
      'Personal portfolio website featuring smooth navigation, interactive sections, responsive layouts, and a signature dark/orange visual identity.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    codeUrl: 'https://github.com/MNASFA/Portfolio',
  },
];

// Visual preview for each project card
// Tip: You can replace any preview below with <img src="/your-image.png" className="h-full w-full object-cover" />
function ProjectPreview({ projectId }: { projectId: string }) {
  if (projectId === 'minishell') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#0c0c0f] p-4 font-mono text-[11px]">
        <div className="flex items-center justify-between text-zinc-500">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-[#ff4d00]" />
          </div>
          <span className="text-[10px]">zsh · 1337</span>
        </div>
        <div className="space-y-1.5">
          <p className="text-[#ff6a2b]">$ ./minishell</p>
          <p className="text-zinc-300">minishell&gt; echo &quot;Hello 1337!&quot; | wc -w</p>
          <p className="text-emerald-400">2</p>
        </div>
      </div>
    );
  }

  if (projectId === 'cub3d') {
    return (
      <div className="relative flex h-full items-center justify-center overflow-hidden bg-[#0c0c0f]">
        <div className="bg-grid-pattern absolute inset-0 opacity-70" />
        <div className="relative flex flex-col items-center">
          <div className="h-20 w-32 rounded-lg border border-[#ff4d00]/45 bg-[#ff4d00]/10 p-2">
            <div className="flex h-full items-end justify-between gap-1">
              <span className="h-10 w-3 rounded-sm bg-[#ff4d00]/40" />
              <span className="h-14 w-3 rounded-sm bg-[#ff4d00]/65" />
              <span className="h-full w-3 rounded-sm bg-[#ff4d00]" />
              <span className="h-12 w-3 rounded-sm bg-[#ff4d00]/65" />
              <span className="h-8 w-3 rounded-sm bg-[#ff4d00]/40" />
            </div>
          </div>
          <span className="mt-2 font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
            Raycasting Engine
          </span>
        </div>
      </div>
    );
  }

  if (projectId === 'philosophers') {
    return (
      <div className="relative flex h-full flex-col items-center justify-center bg-[#0c0c0f]">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-[#ff4d00]/40">
          <span className="absolute -top-2 h-3.5 w-3.5 rounded-full bg-[#ff4d00]" />
          <span className="absolute -right-2 h-3.5 w-3.5 rounded-full bg-zinc-500" />
          <span className="absolute -bottom-2 h-3.5 w-3.5 rounded-full bg-[#ff4d00]/75" />
          <span className="absolute -left-2 h-3.5 w-3.5 rounded-full bg-zinc-500" />
          <span className="font-mono text-[10px] text-zinc-300">P5</span>
        </div>
        <span className="mt-3 font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
          Mutex &amp; Threads
        </span>
      </div>
    );
  }

  if (projectId === 'ecommerce') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#0c0c0f] p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-[#ff7c43] uppercase">
            Storefront UI
          </span>
          <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
            Cart (3)
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-16 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2">
            <div className="h-7 rounded bg-[#ff4d00]/20" />
            <div className="mt-2 h-1.5 w-2/3 rounded bg-zinc-700" />
          </div>
          <div className="h-16 rounded-lg border border-[#ff4d00]/30 bg-white/[0.04] p-2">
            <div className="h-7 rounded bg-[#ff4d00]/35" />
            <div className="mt-2 h-1.5 w-3/4 rounded bg-zinc-600" />
          </div>
          <div className="h-16 rounded-lg border border-white/[0.08] bg-white/[0.03] p-2">
            <div className="h-7 rounded bg-white/10" />
            <div className="mt-2 h-1.5 w-1/2 rounded bg-zinc-700" />
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'pitchmate') {
    return (
      <div className="relative flex h-full flex-col overflow-hidden bg-[#0c0c0f] p-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,77,0,0.16),transparent_55%)]" />
        <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ff4d00] text-[10px] font-black text-white">P</div>
            <span className="text-xs font-bold tracking-wide text-white">Pitch<span className="text-[#ff6a2b]">Mate</span></span>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 font-mono text-[9px] text-emerald-300">● ONLINE</span>
        </div>
        <div className="relative mt-3 flex items-center justify-between">
          <div>
            <p className="font-mono text-[9px] tracking-[0.18em] text-zinc-500 uppercase">Find your next game</p>
            <p className="mt-1 text-sm font-semibold text-white">Nearby matches</p>
          </div>
          <span className="rounded-md border border-[#ff4d00]/30 bg-[#ff4d00]/10 px-2 py-1 font-mono text-[9px] text-[#ff8a5b]">VIEW ALL ↗</span>
        </div>
        <div className="relative mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[#ff4d00]/30 bg-white/[0.045] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-500">TONIGHT · 19:00</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-white">5-a-side</p>
            <p className="mt-1 text-[9px] text-zinc-400">Casablanca · Turf</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex -space-x-1.5">
                <span className="h-4 w-4 rounded-full border border-[#171717] bg-orange-300" />
                <span className="h-4 w-4 rounded-full border border-[#171717] bg-sky-300" />
                <span className="h-4 w-4 rounded-full border border-[#171717] bg-violet-300" />
              </div>
              <span className="font-mono text-[9px] text-emerald-300">8/10</span>
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-500">TOMORROW · 18:30</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <p className="mt-2 text-[11px] font-semibold text-white">7-a-side</p>
            <p className="mt-1 text-[9px] text-zinc-400">Rabat · Stadium</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex -space-x-1.5">
                <span className="h-4 w-4 rounded-full border border-[#171717] bg-lime-300" />
                <span className="h-4 w-4 rounded-full border border-[#171717] bg-pink-300" />
                <span className="h-4 w-4 rounded-full border border-[#171717] bg-amber-200" />
              </div>
              <span className="font-mono text-[9px] text-zinc-400">5/14</span>
            </div>
          </div>
        </div>
        <div className="relative mt-auto flex items-center justify-between pt-3 font-mono text-[9px] text-zinc-500">
          <span>LIVE CHAT</span>
          <span className="text-[#ff6a2b]">SOCKET.IO</span>
          <span>● ● ●</span>
        </div>
      </div>
    );
  }

  if (projectId === 'inception') {
    return (
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[#0c0c0f] p-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,77,0,0.10),transparent_65%)]" />
        <div className="relative mb-3 flex items-center gap-2">
          <span className="rounded-md border border-[#ff4d00]/35 bg-[#ff4d00]/10 px-2 py-1 font-mono text-[9px] tracking-widest text-[#ff8a5b]">DOCKER COMPOSE</span>
          <span className="font-mono text-[9px] text-zinc-500">3 SERVICES</span>
        </div>
        <div className="relative w-full max-w-[260px] rounded-xl border border-white/[0.10] bg-white/[0.025] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">Isolated network</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="flex flex-1 flex-col items-center rounded-lg border border-[#ff4d00]/40 bg-[#ff4d00]/10 px-2 py-2.5">
              <span className="text-[10px] font-bold text-white">NGINX</span>
              <span className="mt-1 font-mono text-[8px] text-zinc-500">:443</span>
            </div>
            <span className="font-mono text-xs text-[#ff6a2b]">↔</span>
            <div className="flex flex-1 flex-col items-center rounded-lg border border-white/[0.12] bg-white/[0.04] px-2 py-2.5">
              <span className="text-[10px] font-bold text-white">WORDPRESS</span>
              <span className="mt-1 font-mono text-[8px] text-zinc-500">:9000</span>
            </div>
          </div>
          <div className="my-2 flex justify-center">
            <span className="font-mono text-xs text-[#ff6a2b]">↕</span>
          </div>
          <div className="mx-auto flex w-1/2 flex-col items-center rounded-lg border border-sky-400/25 bg-sky-400/[0.06] px-2 py-2.5">
            <span className="text-[10px] font-bold text-white">MARIADB</span>
            <span className="mt-1 font-mono text-[8px] text-zinc-500">:3306</span>
          </div>
        </div>
        <div className="relative mt-3 flex items-center gap-3 font-mono text-[9px] text-zinc-500">
          <span>VOLUMES</span>
          <span className="h-1 w-1 rounded-full bg-[#ff6a2b]" />
          <span>NETWORKS</span>
          <span className="h-1 w-1 rounded-full bg-[#ff6a2b]" />
          <span>DOCKER</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#0c0c0f] via-[#111114] to-[#1a0d08]">
      <span className="logo font-serif text-4xl italic text-white">
        Hm<span className="text-[#ff4d00]">.</span>
      </span>
      <span className="mt-1 font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
        Portfolio
      </span>
    </div>
  );
}

export default function ProjectsSection() {
  // Active category filter
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Filter projects by category
  const visibleProjects =
    selectedFilter === 'All'
      ? projectsList
      : projectsList.filter((project) => project.category === selectedFilter);

  return (
    <section id="projects" className="border-b border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff6a2b] uppercase">
              05 // Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-500">
            A showcase of my latest work, from low-level 1337 system programming projects to
            full-stack web applications.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="mb-10 flex flex-wrap gap-2">
          {projectFilters.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#ff4d00] text-white shadow-[0_0_24px_-6px_rgba(255,77,0,0.7)]'
                    : 'border border-white/[0.08] bg-[#111114] text-zinc-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111114] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4d00]/40 hover:bg-[#141418]"
            >
              {/* Project Preview Banner */}
              <div className="relative h-44 border-b border-white/[0.06]">
                <ProjectPreview projectId={project.id} />

                {/* Category Pill */}
                <span className="absolute top-3 left-3 rounded-full border border-white/10 bg-[#09090b]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur-sm">
                  {project.category}
                </span>

                {/* Featured Star */}
                {project.featured && (
                  <span
                    title="Featured project"
                    className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#ff4d00]/35 bg-[#ff4d00]/15 text-[#ff6a2b]"
                  >
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </span>
                )}
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#ff7c43]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links Footer */}
                <div className="mt-5 flex items-center gap-4 border-t border-white/[0.06] pt-4">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-[#ff6a2b]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Code / ReadMe</span>
                  </a>

                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom GitHub Link */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#111114] px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-[#ff4d00]/50 hover:bg-[#ff4d00]/10 hover:text-white"
          >
            <span>View More Projects on GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-[#ff6a2b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
