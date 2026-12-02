import { useState } from 'react';
import { Briefcase, Calendar, GraduationCap, MapPin, Trophy } from 'lucide-react';

// Filter buttons for the timeline
const journeyFilters = ['All', 'Education', 'Experience', 'Achievements'];

// Timeline data (edit or add new items right here)
const journeyItems = [
  {
    id: 1,
    type: 'Education',
    date: '2024 - Present',
    title: '1337 Coding School (42 Network)',
    role: 'Software Engineering Student',
    location: 'Khouribga, Morocco',
    description:
      'Peer-to-peer learning environment focusing on C/C++, algorithms, system administration, and problem-solving through challenging real-world projects.',
    tags: ['C', 'C++', 'Algorithms', 'Unix/Linux', 'Shell'],
  },
  {
    id: 2,
    type: 'Education',
    date: '2020 - 2022',
    title: 'Specialized Institute of Applied Technology',
    role: 'Diploma in Software Development',
    location: 'Casablanca, Morocco',
    description:
      'Comprehensive training in modern web technologies, database management, and software development methodologies with multiple full-stack projects.',
    tags: ['C#', 'React', 'MySQL', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 3,
    type: 'Experience',
    date: '2023',
    title: 'Web Development Internship - Web Agency',
    role: 'Full-Stack Developer Intern',
    location: 'Casablanca, Morocco',
    description:
      'Built responsive React.js and Bootstrap interfaces, refactored HTML/CSS codebases, and designed MySQL queries for client web projects.',
    tags: ['HTML' , 'CSS', 'React', 'MySQL', 'Git', 'Github'],
  },
  {
    id: 4,
    type: 'Education',
    date: '2019',
    title: 'High School Diploma (Baccalauréat)',
    role: 'Physical Sciences – Chemistry',
    location: 'Casablanca, Morocco',
    description:
      'Graduated with honors in Mathematical Sciences, developing strong analytical and logical thinking foundations.',
    tags: ['Mathematics', 'Physics', 'Logic', 'Problem Solving'],
  },
  {
    id: 5,
    type: 'Achievements',
    date: 'June 2024',
    title: '42 Network Piscine Survivor',
    role: 'Intensive Coding Bootcamp',
    location: '1337 Khouribga',
    description:
      'Successfully completed the rigorous 4-week 1337 Piscine, coding 12+ hours daily in C and mastering peer-evaluation and rapid learning.',
    tags: ['C Programming', 'Shell', 'Resilience', 'Peer Learning'],
  },
];

// Pick the right icon for each milestone type
function getTypeIcon(type: string) {
  if (type === 'Experience') return Briefcase;
  if (type === 'Achievements') return Trophy;
  return GraduationCap;
}

export default function JourneySection() {
  // Active filter tab state
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Filter timeline items
  const visibleItems =
    selectedFilter === 'All'
      ? journeyItems
      : journeyItems.filter((item) => item.type === selectedFilter);

  return (
    <section id="journey" className="border-b border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff6a2b] uppercase">
              04 // Timeline
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Journey
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-500">
            My educational background, internship experience, and key milestones on the path to
            software engineering.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mb-14 flex flex-wrap gap-2">
          {journeyFilters.map((filter) => {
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

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Center vertical line on desktop, left line on mobile */}
          <div className="absolute top-0 bottom-0 left-5 w-[1px] bg-gradient-to-b from-[#ff4d00]/60 via-white/15 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-10">
            {visibleItems.map((item, index) => {
              const Icon = getTypeIcon(item.type);
              // Alternate left and right cards on desktop
              const isRightSide = index % 2 === 1;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row ${
                    isRightSide ? 'md:justify-end' : 'md:justify-start'
                  }`}
                >
                  {/* Center Circle Icon */}
                  <div className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#ff4d00]/50 bg-[#09090b] text-[#ff6a2b] shadow-[0_0_20px_-4px_rgba(255,77,0,0.65)] md:left-1/2">
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Timeline Card */}
                  <div
                    className={`pl-14 md:w-[calc(50%-2.25rem)] md:pl-0 ${
                      isRightSide ? 'md:ml-auto' : 'md:mr-auto'
                    }`}
                  >
                    <article className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-all duration-200 hover:border-[#ff4d00]/35 hover:bg-[#141418]">
                      {/* Date & Type Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ff7c43]">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.date}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                          {item.type}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3 className="mt-3 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#ff6a2b]">{item.role}</p>

                      {/* Location */}
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                        <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                        {item.location}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {item.description}
                      </p>

                      {/* Tags */}
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
