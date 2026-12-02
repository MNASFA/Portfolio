const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#09090b]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* 3-Column Footer Grid */}
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <a href="#home" className="inline-flex items-baseline gap-0.5">
              <span className="logo font-serif text-3xl italic text-white">Hm</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Full-stack developer &amp; 1337 Khouribga student crafting clean, modern web
              solutions and systems software.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-mono text-xs font-medium tracking-[0.18em] text-zinc-300 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-400 transition-colors hover:text-[#ff6a2b]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="font-mono text-xs font-medium tracking-[0.18em] text-zinc-300 uppercase">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-2.5">
              {[
                { label: 'GitHub', href: 'https://github.com/MNASFA', short: 'GH' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/houssam-mnasfa-80056b247/', short: 'IN' },
                { label: 'Instagram', href: 'https://www.instagram.com/houssa_mn/', short: 'IG' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111114] font-mono text-xs text-zinc-400 transition-colors hover:border-[#ff4d00]/50 hover:text-[#ff6a2b]"
                >
                  {social.short}
                </a>
              ))}
            </div>
            <p className="mt-4 font-mono text-xs text-zinc-400">houssammnasfa2@gmail.com</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>&copy; 2026 Houssam Mnasfa. Built with React &amp; Tailwind CSS.</p>
          <p className="font-mono text-[11px]">Casablanca &amp; Khouribga, Morocco</p>
        </div>
      </div>
    </footer>
  );
}
