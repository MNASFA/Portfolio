import { useState } from 'react';
import {
  ChevronsDown,
  Code2,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Layers,
  Wind,
  LayoutGrid,
  Cpu,
  Terminal,
  Database,
  AppWindow,
  GitBranch,
  GitFork,
  PenTool,
  Server,
  Workflow,
  Package,
  Zap,
  type LucideIcon,
} from 'lucide-react';

type TabKey = 'skills' | 'tools';

interface SkillItem {
  name: string;
  Icon: LucideIcon;
}

const SKILLS: SkillItem[] = [
  { name: 'HTML', Icon: FileCode2 },
  { name: 'CSS', Icon: Palette },
  { name: 'JavaScript', Icon: Braces },
  { name: 'React.js', Icon: Atom },
  { name: 'Next.js', Icon: Layers },
  { name: 'Tailwind', Icon: Wind },
  { name: 'Bootstrap', Icon: LayoutGrid },
  { name: 'C Language', Icon: Cpu },
  { name: 'C++', Icon: Terminal },
  { name: 'SQL', Icon: Database },
];

const TOOLS: SkillItem[] = [
  { name: 'VS Code', Icon: AppWindow },
  { name: 'GitHub', Icon: GitFork },
  { name: 'Git', Icon: GitBranch },
  { name: 'Canva', Icon: PenTool },
  { name: 'Linux', Icon: Server },
  { name: 'Tldraw', Icon: Workflow },
  { name: 'NPM', Icon: Package },
  { name: 'Vite', Icon: Zap },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('skills');

  const currentData = activeTab === 'skills' ? SKILLS : TOOLS;

  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          {/* Left Side */}
          <div className="w-full text-center lg:w-1/2 lg:text-left">
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-[#ff6a2b] uppercase">
              03 // Technical Stack
            </p>

            <h2 className="font-display text-3xl leading-tight font-bold text-white sm:text-3xl lg:text-4xl">
              These are My
              <br />
              Programming skills and
              <br />
              Some Tools That I am
              <br />
              Using.
            </h2>

            <div className="flex items-center justify-center gap-2.5 pt-8 pb-8 lg:justify-start">
              <strong className="text-base font-light text-zinc-300 sm:text-lg lg:text-sm">
                Toggle the button
              </strong>
              <ChevronsDown className="h-5 w-5 animate-bounce text-[#ff6a2b]" />
            </div>

            {/* Toggle Buttons */}
            <div className="mx-auto inline-flex overflow-hidden rounded-lg border-2 border-orange-600 lg:mx-0">
              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className={`cursor-pointer px-6 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-8 sm:py-3 sm:text-base ${
                  activeTab === 'skills'
                    ? 'bg-orange-600 text-white'
                    : 'bg-transparent text-white hover:text-orange-500'
                }`}
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tools')}
                className={`cursor-pointer px-6 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-8 sm:py-3 sm:text-base ${
                  activeTab === 'tools'
                    ? 'bg-orange-600 text-white'
                    : 'bg-transparent text-white hover:text-orange-500'
                }`}
              >
                Tools
              </button>
            </div>
          </div>

          {/* Right Side - Cards Grid with Staggered Animation */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
              {currentData.map(({ name, Icon }, index) => (
                <div
                  key={`${activeTab}-${name}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className="animate-slideUp group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.07] bg-[#111114] p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-600/50 hover:bg-[#141418]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-600/25 bg-orange-600/10 text-orange-500 transition-colors duration-200 group-hover:bg-orange-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-sm font-semibold text-zinc-200">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}