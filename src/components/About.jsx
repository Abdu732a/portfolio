import { motion } from 'framer-motion';

export default function About({ profile }) {
    return (
        <div className="space-y-20 md:space-y-28">
            {/* Hero Section */}
            <section className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-4 md:pt-8 items-center">
                {/* Left Column: Value Headline, Subheadline, Dual CTAs & Proof Pills */}
                <div className="lg:col-span-7 space-y-7">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-5"
                    >
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00cc66]/10 border border-[#00cc66]/25 font-mono text-xs text-[#00cc66]">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00cc66] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00cc66]" />
                            </span>
                            Available for Full-Time &amp; Contract Builds
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.08]">
                            {profile.headline}
                        </h1>

                        <p className="text-base sm:text-lg text-[#9a9bb0] leading-relaxed max-w-2xl">
                            {profile.subheadline}
                        </p>

                        {/* Quick Proof Pills */}
                        <div className="flex flex-wrap gap-2 pt-1">
                            {profile.proof_pills.map((pill) => (
                                <span
                                    key={pill}
                                    className="px-3 py-1.5 rounded-lg bg-[#0f0f14] border border-[#1e1e2d] font-mono text-xs text-[#c5c6d8]"
                                >
                                    {pill}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Dual CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.36, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-wrap items-center gap-3.5 pt-1"
                    >
                        <a
                            href="#projects"
                            className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00cc66] hover:bg-[#00e673] text-black font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-lg shadow-[#00cc66]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <span>Explore Projects</span>
                            <span className="inline-block transition-transform duration-200 group-hover/btn:translate-y-0.5">↓</span>
                        </a>
                        <a
                            href="#connect"
                            className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0f0f14] hover:bg-[#161622] text-white font-semibold text-sm border border-[#1e1e2d] hover:border-[#00cc66]/40 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                        >
                            <span>Get in Touch</span>
                            <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
                        </a>
                    </motion.div>

                    {/* Compact Metrics Strip */}
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 border-t border-[#1e1e2d] pt-6">
                        {profile.metrics.map((metric, i) => (
                            <motion.div
                                key={metric.label}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.12 * i }}
                                className="bg-[#0f0f14]/80 border border-[#1e1e2d] p-3.5 sm:p-4 rounded-xl hover:border-[#00cc66]/30 transition-colors"
                            >
                                <div className="text-lg sm:text-2xl font-bold text-white font-mono tracking-tight">
                                    {metric.value}
                                </div>
                                <div className="text-[11px] sm:text-xs text-[#7a7b93] font-mono mt-0.5">
                                    {metric.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Architecture Snapshot Terminal */}
                <div className="lg:col-span-5">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.55, delay: 0.15 }}
                        className="bg-[#0b0b0f] border border-[#1e1e2d] rounded-2xl shadow-2xl overflow-hidden font-mono text-xs group hover:border-[#00cc66]/40 transition-all duration-300"
                    >
                        <div className="bg-[#12121a] px-4 py-3 border-b border-[#1e1e2d] flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
                            </div>
                            <span className="text-[#6c6d83] text-[11px] font-medium">stack.config.ts</span>
                            <span className="text-[#00cc66] text-[10px]">● online</span>
                        </div>

                        <div className="p-5 sm:p-6 overflow-x-auto custom-scrollbar bg-[#08080c]/90">
                            <pre className="text-[#a0a0b8] leading-relaxed">
                                <code>
                                    <span className="text-[#ff79c6]">const</span> <span className="text-[#50fa7b]">engineer</span> = &#123;{"\n"}
                                    {"  "}<span className="text-[#8be9fd]">name</span>: <span className="text-[#f1fa8c]">'{profile.first_name} {profile.last_name}'</span>,{"\n"}
                                    {"  "}<span className="text-[#8be9fd]">web</span>: [<span className="text-[#f1fa8c]">'React'</span>, <span className="text-[#f1fa8c]">'Next.js'</span>, <span className="text-[#f1fa8c]">'TypeScript'</span>],{"\n"}
                                    {"  "}<span className="text-[#8be9fd]">mobile</span>: [<span className="text-[#f1fa8c]">'React Native'</span>, <span className="text-[#f1fa8c]">'Expo'</span>],{"\n"}
                                    {"  "}<span className="text-[#8be9fd]">backend</span>: [<span className="text-[#f1fa8c]">'Node.js'</span>, <span className="text-[#f1fa8c]">'Express'</span>, <span className="text-[#f1fa8c]">'Laravel'</span>],{"\n"}
                                    {"  "}<span className="text-[#8be9fd]">offline</span>: [<span className="text-[#f1fa8c]">'SQLite'</span>, <span className="text-[#f1fa8c]">'AsyncStorage'</span>, <span className="text-[#f1fa8c]">'Sync'</span>],{"\n"}
                                    {"  "}<span className="text-[#8be9fd]">priority</span>: <span className="text-[#00cc66]">'Clarity, speed & reliability'</span>{"\n"}
                                    &#125;;
                                </code>
                            </pre>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Scannable Experience & Education Strip */}
            <section id="experience" className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#181820] pb-4">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#00cc66]">// Background</p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                            Experience &amp; Education
                        </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#7a7b93]">
                        Focused on resilient, user-centered engineering.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {profile.experience.map((item) => (
                        <motion.div
                            key={item.role}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="bg-[#0f0f14] border border-[#1e1e2d] hover:border-[#00cc66]/35 rounded-2xl p-6 space-y-4 transition-colors"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                    <h3 className="text-lg font-bold text-white">{item.role}</h3>
                                    <p className="text-xs font-mono text-[#00cc66] mt-0.5">{item.org}</p>
                                </div>
                                <span className="text-[11px] font-mono bg-[#161622] text-[#a0a2b8] border border-[#222234] px-3 py-1 rounded-full">
                                    {item.period}
                                </span>
                            </div>

                            <ul className="space-y-2">
                                {item.points.map((pt, idx) => (
                                    <li key={idx} className="text-sm text-[#9a9bb0] flex items-start gap-2.5 leading-relaxed">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#00cc66] mt-2 shrink-0" />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}