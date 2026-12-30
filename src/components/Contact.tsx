import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Github, Linkedin, Mail, Copy, Check } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { SectionHeader } from './SwissUI';

const Contact = () => {
  const { contact, siteMeta } = portfolioData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isFlying, setIsFlying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFlying(true);

    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    setTimeout(() => {
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setIsFlying(false);
      setFormData({ name: '', email: '', message: '' });
    }, 650);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = siteMeta.socials.email;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-11 sm:py-16 md:py-24 border-b-[1.5px] border-border swiss-grid-bg"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader
          code={contact.code}
          heading={contact.heading}
          subtitle={contact.subtext}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 brutal-card p-5 sm:p-8 space-y-4 sm:space-y-6"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs uppercase tracking-widest text-muted mb-2"
              >
                01 / Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={contact.placeholders.name}
                className="w-full px-3.5 py-2.5 bg-bg text-foreground border-[1.5px] border-border font-sans text-base placeholder:text-muted/70"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs uppercase tracking-widest text-muted mb-2"
              >
                02 / Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={contact.placeholders.email}
                className="w-full px-3.5 py-2.5 bg-bg text-foreground border-[1.5px] border-border font-sans text-base placeholder:text-muted/70"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-widest text-muted mb-2"
              >
                03 / Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={contact.placeholders.message}
                className="w-full px-3.5 py-2.5 bg-bg text-foreground border-[1.5px] border-border font-sans text-base placeholder:text-muted/70 resize-y"
              />
            </div>

            <div className="pt-2 overflow-hidden">
              <motion.button
                type="submit"
                disabled={isFlying}
                animate={
                  isFlying
                    ? { x: 260, y: -60, opacity: 0, rotate: 12 }
                    : { x: 0, y: 0, opacity: 1, rotate: 0 }
                }
                transition={{ duration: 0.55 }}
                className="brutal-btn px-6 py-3 bg-cobalt text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold inline-flex items-center gap-2.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </motion.button>
            </div>
          </motion.form>

          {/* Direct Channels & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="brutal-card p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                DIRECT DISPATCH
              </p>
              <p className="font-mono text-base sm:text-lg font-bold text-foreground mb-4 break-all">
                {contact.email}
              </p>
              <button
                type="button"
                onClick={copyEmail}
                className="brutal-btn px-4 py-2 bg-bg text-foreground font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied Email' : 'Copy Email'}
              </button>
            </div>

            <div className="brutal-card p-6 space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                NETWORK NODES
              </p>

              <a
                href={siteMeta.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn w-full px-4 py-3 bg-bg text-foreground hover:bg-cobalt hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4" />
                  GitHub
                </span>
                <span>@{siteMeta.socials.githubHandle}</span>
              </a>

              <a
                href={siteMeta.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn w-full px-4 py-3 bg-bg text-foreground hover:bg-cobalt hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </span>
                <span>irfan358</span>
              </a>

              <a
                href={siteMeta.socials.email}
                className="brutal-btn w-full px-4 py-3 bg-bg text-foreground hover:bg-cobalt hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="w-4 h-4" />
                  Email
                </span>
                <span>{contact.email}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
