import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Download, ExternalLink } from 'lucide-react';
import { codingProfiles, personalInfo } from '../../data/portfolio';
import { AnimatedSection, SectionTitle } from '../common/SectionShell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function Contact({
  onShowToast,
  onOpenResume,
}: {
  onShowToast: (msg: string) => void;
  onOpenResume: () => void;
}) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setFormState({ name: '', email: '', message: '' });
      onShowToast('Thank you! Your message has been recorded. I will get back to you shortly.');
    }, 900);
  };

  const copyToClipboard = (text: string, key: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onShowToast(`Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedKey(null), 2400);
  };

  return (
    <AnimatedSection id="contact">
      <SectionTitle title="Profiles & Contact" subtitle="Open for Opportunities" />

      {/* Coding & Professional Profiles (Only profiles from Resume) */}
      <div className="max-w-[1000px] mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {codingProfiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="no-underline block"
              >
                <Card className="p-5 sm:p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-violet-500/25 flex items-center justify-center shrink-0">
                      <Icon size={24} color={profile.color} />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="text-base font-bold text-slate-100 m-0"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {profile.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-sky-400 font-medium truncate m-0">
                        {profile.username}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 mb-0">
                        {profile.description}
                      </p>
                    </div>
                  </div>
                  <ExternalLink size={18} className="text-slate-400 shrink-0" />
                </Card>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Contact Info + Form */}
      <div className="max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Direct Contact */}
        <div className="lg:col-span-5 space-y-4">
          <h3
            className="text-xl font-bold text-slate-100 mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Let&apos;s Connect
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Actively seeking entry-level{' '}
            <strong className="text-slate-200">
              Python Developer, Backend Developer, Automation Engineer, or Full-Stack Fresher
            </strong>{' '}
            opportunities. Feel free to reach out directly.
          </p>

          {/* Email */}
          <Card className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-violet-300" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400 m-0">Email</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm text-slate-100 font-semibold no-underline truncate block"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(personalInfo.email, 'email', 'Email')}
              title="Copy email"
              aria-label="Copy email address"
              className="p-2 rounded-lg bg-white/5 border border-violet-500/20 text-slate-300 cursor-pointer hover:bg-white/10"
            >
              {copiedKey === 'email' ? (
                <Check size={16} className="text-emerald-400" />
              ) : (
                <Copy size={16} />
              )}
            </button>
          </Card>

          {/* Phone */}
          <Card className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400 m-0">Phone</p>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="text-sm text-slate-100 font-semibold no-underline"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard(personalInfo.phone, 'phone', 'Phone')}
              title="Copy phone"
              aria-label="Copy phone number"
              className="p-2 rounded-lg bg-white/5 border border-violet-500/20 text-slate-300 cursor-pointer hover:bg-white/10"
            >
              {copiedKey === 'phone' ? (
                <Check size={16} className="text-emerald-400" />
              ) : (
                <Copy size={16} />
              )}
            </button>
          </Card>

          {/* Location */}
          <Card className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 flex items-center justify-center shrink-0">
              <MapPin size={18} className="text-sky-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 m-0">Location</p>
              <p className="text-sm text-slate-100 font-semibold m-0">
                {personalInfo.location}
              </p>
            </div>
          </Card>

          <div className="pt-2">
            <Button variant="secondary" className="w-full" onClick={onOpenResume}>
              <Download size={17} /> Preview &amp; Download Resume
            </Button>
          </div>
        </div>

        {/* Right: Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 glass-card p-6 sm:p-8"
        >
          <h4
            className="text-lg font-bold text-slate-100 mb-5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Send a Direct Message
          </h4>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-slate-400 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                placeholder="Recruiter or Hiring Manager"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-slate-400 mb-1.5"
              >
                Your Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                className="form-input"
                placeholder="name@company.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-400 mb-1.5"
              >
                Message / Role Details
              </label>
              <textarea
                id="contact-message"
                className="form-input resize-y"
                placeholder="We would like to discuss a Python / Backend Developer opportunity..."
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                required
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSending}>
              {isSending ? (
                'Sending Message...'
              ) : (
                <>
                  <Send size={17} /> Send Message
                </>
              )}
            </Button>
          </div>
        </motion.form>
      </div>
    </AnimatedSection>
  );
}
