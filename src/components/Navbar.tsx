import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onOpenContact: () => void;
}

// Navigation links matching each section ID on the page
const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection, onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll smoothly to the clicked section
  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        {/* Signature Hm. Wordmark */}
        <a
          href="#home"
          className="group flex items-baseline gap-0.5 select-none focus:outline-none"
          aria-label="Houssam Mnasfa Home"
        >
          <span className="logo font-serif text-3xl italic tracking-tight text-[#f4f4f6] transition-colors group-hover:text-white">
            Hm
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00] transition-transform duration-300 group-hover:scale-125" />
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-4 -bottom-[1.35rem] h-[2px] rounded-full bg-[#ff4d00]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Cluster: Internship Indicator + Avatar */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenContact}
            className="group flex cursor-pointer items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-all hover:border-[#ff4d00]/40 hover:bg-[#ff4d00]/10 hover:text-white"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to Internships</span>
          </button>

          <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-[#ff4d00]/40 ring-2 ring-[#ff4d00]/15">
            <img
              src="/profile.webp"
              alt="Houssam Mnasfa"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Mobile Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#09090b]/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#ff4d00]/10 text-[#ff6a2b]"
                      : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
