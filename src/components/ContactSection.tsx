import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('houssammnasfa2@gmail.com');
    } catch {
      // Ignore clipboard error if blocked
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  // Handle contact form submission
 const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('https://formspree.io/f/xrpqnyol', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch {
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#ff6a2b] uppercase">
              06 // Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get In Touch
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-500">
            Have an internship opportunity or project in mind? Feel free to reach out directly.
          </p>
        </div>

        {/* Two-Column Contact Layout */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Let&apos;s Connect</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                I&apos;m currently looking for a software engineering or full-stack internship.
                Whether you have an opportunity, a question, or just want to say hi, I&apos;ll get
                back to you quickly.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-3">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#111114] p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ff4d00]/20 bg-[#ff4d00]/10 text-[#ff6a2b]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-zinc-500 uppercase">Email</p>
                    <p className="truncate text-sm font-medium text-zinc-100">
                      houssammnasfa2@gmail.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#ff4d00]/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-[#111114] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ff4d00]/20 bg-[#ff4d00]/10 text-[#ff6a2b]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-zinc-500 uppercase">Location</p>
                  <p className="text-sm font-medium text-zinc-100">
                    Casablanca / Khouribga, Morocco
                  </p>
                </div>
              </div>

              {/* Availability Card */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-[#111114] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-zinc-500 uppercase">Availability</p>
                  <p className="text-sm font-medium text-emerald-300">
                    Open to Internships &amp; Collaborations
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <p className="mb-3 font-mono text-xs text-zinc-500 uppercase">Follow Me</p>
              <div className="flex items-center gap-2.5">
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
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111114] font-mono text-xs font-medium text-zinc-400 transition-all hover:border-[#ff4d00]/50 hover:bg-[#ff4d00]/10 hover:text-[#ff6a2b]"
                  >
                    {social.short}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Message Sent!
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 cursor-pointer rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#ff4d00]/50 hover:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-xs text-zinc-400"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-white/[0.08] bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-xs text-zinc-400"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-white/[0.08] bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-xs text-zinc-400"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Internship Opportunity / Project Inquiry"
                      className="w-full rounded-xl border border-white/[0.08] bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-xs text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your opportunity or project..."
                      className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#09090b] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#ff4d00] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_-8px_rgba(255,77,0,0.65)] transition-all hover:bg-[#ff5f1a]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
