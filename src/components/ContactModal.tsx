import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('houssammnasfa2@gmail.com');
    } catch {
      // Ignore clipboard fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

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
          message,
        }),
      });

      if (response.ok) {
        setSent(true);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch {
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#111114] p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-xs tracking-[0.18em] text-[#ff6a2b] uppercase">
          Internship Inquiry
        </p>
        <h3 id="contact-modal-title" className="mt-1.5 font-display text-2xl font-bold text-white">
          Let&apos;s Connect
        </h3>
        <p className="mt-1.5 text-sm text-zinc-400">
          Reach out directly for internship opportunities, technical interviews, or project
          discussions.
        </p>

        {/* Direct Email Row */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0c0c0f] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#ff4d00]" />
            <span className="truncate font-mono text-xs text-zinc-200">
              houssammnasfa2@gmail.com
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#ff4d00]/40 hover:text-white"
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

        {sent ? (
          <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-6 text-center">
            <p className="font-display text-base font-semibold text-emerald-300">
              Message ready!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Team Name"
                  className="w-full rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] text-zinc-400">
                Internship / Message
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the role, stack, or interview availability..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0c0c0f] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#ff4d00]/60 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <MapPin className="h-3 w-3 text-[#ff4d00]" />
                Casablanca / Khouribga · Remote
              </span>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff5f1a]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
