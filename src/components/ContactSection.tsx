import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, Copy, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { MaskedReveal, OrganicOliveShape, Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const FORMSPREE_ENDPOINT =
  (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() ||
  'https://formspree.io/f/mqpbkvlp';

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Full Stack / AI Engineering Role');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (!FORMSPREE_ENDPOINT) {
      setErrorMsg(
        `Formspree endpoint is not configured yet. Please email directly at ${PROFILE.email}.`,
      );
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { errors?: { message?: string }[] }
          | null;
        const reason = data?.errors?.map((err) => err.message).filter(Boolean).join(', ');
        throw new Error(reason || 'Failed to deliver your message. Please try again.');
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Unable to submit right now. Please email ${PROFILE.email} directly.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 lg:py-36 bg-gradient-to-b from-[#F7F7F3] to-[#EFECE4]/80 border-b border-[#222222]/12 overflow-hidden"
    >
      <OrganicOliveShape
        variant="leaf"
        className="hidden lg:block absolute -right-28 bottom-0 w-[440px] h-[440px]"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-14 sm:mb-20 border-b border-[#798568]/25">
          <div className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#798568]">
            <span className="w-2 h-2 rounded-full bg-[#798568]" />
            <span>06 // GET IN TOUCH</span>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.15em] text-[#29392D]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {PROFILE.availability}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-1">
              <MaskedReveal>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.04] text-[#29392D]">
                  Let’s engineer
                </h2>
              </MaskedReveal>
              <MaskedReveal delay={0.1}>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.04] text-[#798568]">
                  something meaningful.
                </h2>
              </MaskedReveal>
            </div>

            <Reveal delay={0.12}>
              <p className="text-base sm:text-lg text-[#222222]/78 leading-relaxed max-w-xl">
                Open to Software Engineer, Full Stack Developer, and AI Engineer opportunities,
                technical collaborations, and teams building scalable software and applied AI
                products globally.
              </p>
            </Reveal>

            {/* Direct Channels */}
            <Reveal delay={0.16} className="space-y-4 pt-2">
              <div className="p-5 bg-white border border-[#798568]/30 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#798568]">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-display font-semibold text-base sm:text-lg text-[#29392D] hover:text-[#798568] mt-0.5 inline-block transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#EFECE4] border border-[#798568]/30 hover:border-[#29392D] font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copied ? 'Copied' : 'Copy'}
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="p-4 bg-white border border-[#798568]/25 hover:border-[#29392D] transition-colors flex items-center gap-3"
                >
                  <Phone className="w-4 h-4 text-[#798568] shrink-0" />
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#798568]">
                      Phone
                    </div>
                    <div className="font-mono-tech text-xs text-[#222222] mt-0.5">
                      {PROFILE.phone}
                    </div>
                  </div>
                </a>
                <div className="p-4 bg-white border border-[#798568]/25 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#798568] shrink-0" />
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#798568]">
                      Location
                    </div>
                    <div className="font-mono-tech text-xs text-[#222222] mt-0.5">
                      {PROFILE.fullLocation}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#798568]/30 hover:bg-[#29392D] hover:text-[#F7F7F3] hover:border-[#29392D] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-[#798568]/30 hover:bg-[#29392D] hover:text-[#F7F7F3] hover:border-[#29392D] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#798568]/20 text-[#29392D] border border-[#798568]/35 hover:bg-[#29392D] hover:text-[#F7F7F3] font-mono-tech text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  View Original Résumé
                </motion.button>
              </div>
            </Reveal>
          </div>

          {/* Right Inquiry Form with Architectural Olive Offset Frame */}
          <Reveal delay={0.14} className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 bg-[#798568]/15 border border-[#798568]/25 -z-0"
            />
            <div className="relative z-10 bg-white border border-[#798568]/35 p-6 sm:p-9 shadow-[0_24px_60px_rgba(41,57,45,0.08)]">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#29392D] text-[#F7F7F3] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#222222]">
                    Message sent successfully
                  </h3>
                  <p className="text-sm text-[#222222]/75 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your inquiry has been delivered to Garvi Yadav, and she will
                    get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMsg(null);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="font-mono-tech text-xs uppercase tracking-widest text-[#29392D] underline underline-offset-4 cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#798568] pb-3 border-b border-[#E6E1D5]">
                    <span>Direct Message // Formspree</span>
                    <span className="text-[#29392D]/60">TLS Encrypted</span>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#F7F7F3] border border-[#222222]/25 text-xs text-[#222222]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#29392D] shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#222222]/70 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter or Engineer Name"
                        className="w-full px-3.5 py-2.5 bg-[#F7F7F3] border border-[#798568]/25 text-sm focus:outline-none focus:border-[#29392D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#222222]/70 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 bg-[#F7F7F3] border border-[#798568]/25 text-sm focus:outline-none focus:border-[#29392D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#222222]/70 mb-1.5">
                      Inquiry Context
                    </label>
                    <select
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F7F3] border border-[#798568]/25 text-sm focus:outline-none focus:border-[#29392D]"
                    >
                      <option>Full Stack / AI Engineering Role</option>
                      <option>Software Engineering Internship</option>
                      <option>Technical Collaboration</option>
                      <option>General Engineering Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#222222]/70 mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about the engineering role, project scope, or team..."
                      className="w-full px-3.5 py-2.5 bg-[#F7F7F3] border border-[#798568]/25 text-sm focus:outline-none focus:border-[#29392D] resize-y"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={submitting ? undefined : { y: -2 }}
                    whileTap={submitting ? undefined : { scale: 0.98 }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#29392D] hover:bg-[#1e2a21] disabled:opacity-65 text-[#F7F7F3] font-mono-tech text-xs uppercase tracking-[0.15em] transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </motion.button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
