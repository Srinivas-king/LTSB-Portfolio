import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { copyProtectedEmail, PROFILE } from '../data/portfolioData';
import VenomButton from './VenomButton';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeInput(value, { allowNewlines = false } = {}) {
  const withoutControls = allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return withoutControls.replace(/[<>]/g, '').trim();
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleCopyEmail = async () => {
    try {
      const ok = await copyProtectedEmail();
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (cooldown > 0) {
      setFeedback({
        type: 'error',
        text: `Please wait ${cooldown}s before sending another message.`,
      });
      return;
    }

    // Honeypot bot check
    if (botcheck) {
      setFeedback({
        type: 'error',
        text: 'Automated submission blocked.',
      });
      return;
    }

    const trimmedName = sanitizeInput(name);
    const trimmedEmail = sanitizeInput(email);
    const trimmedMsg = sanitizeInput(message, { allowNewlines: true });

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setFeedback({
        type: 'error',
        text: 'Full Name must be between 2 and 80 characters.',
      });
      return;
    }

    if (trimmedEmail.length < 5 || trimmedEmail.length > 120 || !EMAIL_REGEX.test(trimmedEmail)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address (max 120 characters).',
      });
      return;
    }

    if (trimmedMsg.length < 10 || trimmedMsg.length > 1500) {
      setFeedback({
        type: 'error',
        text: 'Message must be between 10 and 1500 characters.',
      });
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setFeedback({
        type: 'error',
        text: 'Form endpoint requires VITE_WEB3FORMS_KEY in .env. Please use the Copy Email button on the left to reach out directly.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMsg,
          subject: `Portfolio Inquiry from ${trimmedName}`,
          botcheck: false,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setFeedback({
          type: 'success',
          text: 'Message sent successfully! Thank you for reaching out — I will reply within 24 hours.',
        });
        setName('');
        setEmail('');
        setMessage('');
        setCooldown(30);
      } else {
        setFeedback({
          type: 'error',
          text: result.message || 'Unable to send message right now. Please try Copy Email instead.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Network error while submitting. Please use the Copy Email button on the left.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="no-print scroll-mt-24 relative overflow-hidden bg-gradient-to-b from-[#F0FDF4]/55 via-[#DCFCE7]/30 to-white/60 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="mb-12 flex flex-col items-start gap-3"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-white/85 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#065F46]">
              CONTACT
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-[#065F46]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
              AVAILABLE FOR WORK
            </span>
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Let&apos;s Build Something Together
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
            Have a project in mind, an opportunity, or just want to say hi? Drop a message below.
          </p>
        </motion.div>

        {/* 2-Column Frosted Glass Split Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Card: Direct Connect */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#059669]">
                Direct Connect
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                Reach Out Securely
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Copy my email directly to your clipboard or connect via GitHub and LinkedIn.
              </p>

              {/* One-Click Protected Copy Email Card */}
              <div className="mt-6 rounded-2xl border border-emerald-700/15 bg-gradient-to-br from-white to-emerald-50/70 p-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#065F46] text-white">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#065F46]">
                        Protected Email
                      </span>
                      <span className="font-mono text-xs font-medium text-[#0F172A]">
                        {PROFILE.maskedEmailLabel}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#065F46] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#059669] active:scale-[0.97]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location & Social Pills */}
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-900/10 bg-white/80 px-4 py-3 text-sm text-[#0F172A]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-900/12 bg-white/90 px-4 py-3 text-xs font-semibold text-[#0F172A] shadow-xs transition hover:border-[#059669] hover:text-[#065F46] active:scale-[0.97]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-900/12 bg-white/90 px-4 py-3 text-xs font-semibold text-[#0F172A] shadow-xs transition hover:border-[#059669] hover:text-[#065F46] active:scale-[0.97]"
                  >
                    <Linkedin className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time Pill */}
            <div className="mt-6 flex items-center justify-between border-t border-emerald-900/10 pt-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#065F46]">
                <Clock className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                Response time: Under 24 hours
              </span>
              <ShieldCheck className="h-4 w-4 text-[#059669]" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Right Card: Spam-Protected Web3Forms Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.06 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden Honeypot Checkbox */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#065F46]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-emerald-900/15 bg-white/90 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#065F46]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-emerald-900/15 bg-white/90 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#065F46]"
                  >
                    Message
                  </label>
                  <span className="font-mono text-[10px] tabular-nums text-[#475569]">
                    {message.length}/1500
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  minLength={10}
                  maxLength={1500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, role, or engineering challenge..."
                  className="w-full resize-none rounded-2xl border border-emerald-900/15 bg-white/90 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#059669] focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                />
              </div>

              {/* Animated Feedback Toast */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="status"
                    className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs leading-relaxed ${feedback.type === 'success'
                      ? 'border-emerald-600/25 bg-emerald-50 text-[#065F46]'
                      : 'border-amber-500/30 bg-amber-50/90 text-amber-950'
                      }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    )}
                    <span>{feedback.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-[#475569]">
                  Protected by honeypot &amp; 30s rate cooldown
                </span>

                <VenomButton
                  type="submit"
                  variant="primary"
                  disabled={submitting || cooldown > 0}
                >
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span>
                    {submitting
                      ? 'Sending...'
                      : cooldown > 0
                        ? `Wait ${cooldown}s`
                        : 'Send Message'}
                  </span>
                </VenomButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
