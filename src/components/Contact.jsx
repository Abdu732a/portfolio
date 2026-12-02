import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact({ contact }) {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
            toast.success('Email copied to clipboard', {
                style: {
                    background: '#0a1c11',
                    color: '#00cc66',
                    border: '1px solid #1B4332',
                    fontFamily: 'monospace',
                    fontSize: '12px'
                }
            });
        } catch {
            toast.error('Could not copy email');
        }
    };

    const handleSend = (e) => {
        e.preventDefault();
        setLoading(true);

        const transmissionToast = toast.loading('Sending message...', {
            style: {
                background: '#111116',
                color: '#ededed',
                border: '1px solid #1e1e28',
                fontFamily: 'monospace',
                fontSize: '12px'
            }
        });

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        emailjs.send(
            serviceId,
            templateId,
            {
                from_name: form.name,
                reply_to: form.email,
                message: form.message,
                to_email: contact.email,
            },
            publicKey
        )
            .then(() => {
                setLoading(false);
                setForm({ name: '', email: '', message: '' });

                toast.success('Message sent successfully!', {
                    id: transmissionToast,
                    duration: 4000,
                    style: {
                        background: '#0a1c11',
                        color: '#00cc66',
                        border: '1px solid #1B4332',
                        fontFamily: 'monospace',
                        fontSize: '12px'
                    },
                    iconTheme: {
                        primary: '#00cc66',
                        secondary: '#0a1c11',
                    },
                });
            })
            .catch((error) => {
                setLoading(false);
                console.error("EmailJS Transmission Error:", error);

                toast.error('Failed to send. Please email directly.', {
                    id: transmissionToast,
                    duration: 5000,
                    style: {
                        background: '#1c0a0a',
                        color: '#f87171',
                        border: '1px solid #7f1d1d',
                        fontFamily: 'monospace',
                        fontSize: '12px'
                    },
                    iconTheme: {
                        primary: '#f87171',
                        secondary: '#1c0a0a',
                    },
                });
            });
    };

    return (
        <section id="connect" className="bg-[#0f0f14] border border-[#1e1e2d] rounded-2xl p-6 sm:p-10 md:p-12 relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#00cc66]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
                {/* Left Column: Direct Channels */}
                <div className="md:col-span-5 space-y-6">
                    <div className="space-y-2">
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#00cc66]">// Let&apos;s Build</p>
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                            Start a Project
                        </h2>
                        <p className="text-sm text-[#9a9bb0] leading-relaxed">
                            Open to full-time engineering roles, mobile &amp; web product builds, and offline-first system architecture.
                        </p>
                    </div>

                    <div className="space-y-2.5 font-mono text-xs">
                        <div className="flex items-center gap-2">
                            <a
                                href={`mailto:${contact.email}`}
                                className="flex-1 flex items-center gap-3 p-3 bg-[#09090d] border border-[#1e1e2d] hover:border-[#00cc66]/50 transition-colors rounded-xl text-[#b4b5c6] hover:text-white min-w-0"
                            >
                                <svg className="w-4 h-4 text-[#00cc66] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span className="truncate">{contact.email}</span>
                            </a>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label="Copy email address"
                                className={`min-w-[84px] px-3.5 py-3 border rounded-xl font-semibold transition-all duration-200 active:scale-[0.97] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] ${
                                    copied
                                        ? 'bg-[#00cc66] text-black border-[#00cc66]'
                                        : 'bg-[#161622] hover:bg-[#1e1e2e] text-[#d2d3e0] hover:text-white border-[#222234] hover:border-[#00cc66]/50'
                                }`}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    {copied ? (
                                        <motion.span
                                            key="copied"
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -4 }}
                                            transition={{ duration: 0.16 }}
                                            className="inline-flex items-center justify-center gap-1"
                                        >
                                            ✓ Copied
                                        </motion.span>
                                    ) : (
                                        <motion.span
                                            key="copy"
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -4 }}
                                            transition={{ duration: 0.16 }}
                                            className="inline-flex items-center justify-center gap-1.5"
                                        >
                                            Copy
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>

                        <a
                            href={`tel:${contact.phone}`}
                            className="flex items-center gap-3 p-3 bg-[#09090d] border border-[#1e1e2d] hover:border-[#00cc66]/50 transition-colors rounded-xl text-[#b4b5c6] hover:text-white"
                        >
                            <svg className="w-4 h-4 text-[#00cc66] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            <span>{contact.phone}</span>
                        </a>

                        <div className="grid grid-cols-3 gap-2 pt-1">
                            <a
                                href={contact.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-center py-2.5 px-2 bg-[#09090d] border border-[#1e1e2d] hover:border-[#00cc66]/50 rounded-xl text-[#b4b5c6] hover:text-white transition-colors"
                            >
                                GitHub ↗
                            </a>
                            <a
                                href={contact.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-center py-2.5 px-2 bg-[#09090d] border border-[#1e1e2d] hover:border-[#00cc66]/50 rounded-xl text-[#b4b5c6] hover:text-white transition-colors"
                            >
                                LinkedIn ↗
                            </a>
                            {contact.telegram && (
                                <a
                                    href={contact.telegram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-center py-2.5 px-2 bg-[#09090d] border border-[#1e1e2d] hover:border-[#00cc66]/50 rounded-xl text-[#b4b5c6] hover:text-white transition-colors"
                                >
                                    Telegram ↗
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Clean Inquiry Form */}
                <div className="md:col-span-7">
                    <form onSubmit={handleSend} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <input
                                type="text"
                                required
                                aria-label="Your Name"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="bg-[#09090d] border border-[#1e1e2d] rounded-xl p-3.5 text-sm text-white placeholder-[#5c5c70] focus:border-[#00cc66] focus:outline-none transition-colors w-full"
                            />
                            <input
                                type="email"
                                required
                                aria-label="Your Email Address"
                                placeholder="Your Email Address"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="bg-[#09090d] border border-[#1e1e2d] rounded-xl p-3.5 text-sm text-white placeholder-[#5c5c70] focus:border-[#00cc66] focus:outline-none transition-colors w-full"
                            />
                        </div>
                        <textarea
                            rows="5"
                            required
                            aria-label="Project details"
                            placeholder="Tell me about your project, timeline, or role..."
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className="bg-[#09090d] border border-[#1e1e2d] rounded-xl p-3.5 text-sm text-white placeholder-[#5c5c70] focus:border-[#00cc66] focus:outline-none transition-colors resize-none w-full"
                        />

                        <div className="flex pt-1 justify-start">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-[#00cc66] hover:bg-[#00e673] text-black font-semibold text-sm px-8 py-3.5 rounded-xl transition-all duration-200 w-full sm:w-auto disabled:opacity-50 cursor-pointer shadow-lg shadow-[#00cc66]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                {loading ? 'Sending...' : 'Send Message ↗'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
