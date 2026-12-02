import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

const FILTER_TABS = ['All', 'Mobile Apps', 'Web & Full-Stack'];
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop';
const EASE_OUT = [0.22, 1, 0.36, 1];

const CALLOUT_THEMES = {
    emerald: {
        cardIdle: 'bg-emerald-500/[0.06] border-emerald-500/25 hover:border-emerald-400/55',
        cardActive: 'bg-emerald-500/[0.14] border-emerald-400/80 shadow-lg shadow-emerald-500/15',
        iconIdle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
        iconActive: 'bg-emerald-400 text-black border-emerald-300',
        title: 'text-emerald-200',
        stroke: '#34d399',
    },
    amber: {
        cardIdle: 'bg-amber-500/[0.06] border-amber-500/25 hover:border-amber-400/55',
        cardActive: 'bg-amber-500/[0.14] border-amber-400/80 shadow-lg shadow-amber-500/15',
        iconIdle: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
        iconActive: 'bg-amber-400 text-black border-amber-300',
        title: 'text-amber-200',
        stroke: '#fbbf24',
    },
    blue: {
        cardIdle: 'bg-blue-500/[0.06] border-blue-500/25 hover:border-blue-400/55',
        cardActive: 'bg-blue-500/[0.14] border-blue-400/80 shadow-lg shadow-blue-500/15',
        iconIdle: 'bg-blue-500/15 text-blue-300 border-blue-500/35',
        iconActive: 'bg-blue-400 text-black border-blue-300',
        title: 'text-blue-200',
        stroke: '#60a5fa',
    },
    sky: {
        cardIdle: 'bg-sky-500/[0.06] border-sky-500/25 hover:border-sky-400/55',
        cardActive: 'bg-sky-500/[0.14] border-sky-400/80 shadow-lg shadow-sky-500/15',
        iconIdle: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
        iconActive: 'bg-sky-400 text-black border-sky-300',
        title: 'text-sky-200',
        stroke: '#38bdf8',
    },
    violet: {
        cardIdle: 'bg-violet-500/[0.06] border-violet-500/25 hover:border-violet-400/55',
        cardActive: 'bg-violet-500/[0.14] border-violet-400/80 shadow-lg shadow-violet-500/15',
        iconIdle: 'bg-violet-500/15 text-violet-300 border-violet-500/35',
        iconActive: 'bg-violet-400 text-black border-violet-300',
        title: 'text-violet-200',
        stroke: '#a78bfa',
    },
    coral: {
        cardIdle: 'bg-rose-500/[0.06] border-rose-500/25 hover:border-rose-400/55',
        cardActive: 'bg-rose-500/[0.14] border-rose-400/80 shadow-lg shadow-rose-500/15',
        iconIdle: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
        iconActive: 'bg-rose-400 text-black border-rose-300',
        title: 'text-rose-200',
        stroke: '#fb7185',
    },
    teal: {
        cardIdle: 'bg-teal-500/[0.06] border-teal-500/25 hover:border-teal-400/55',
        cardActive: 'bg-teal-500/[0.14] border-teal-400/80 shadow-lg shadow-teal-500/15',
        iconIdle: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
        iconActive: 'bg-teal-400 text-black border-teal-300',
        title: 'text-teal-200',
        stroke: '#2dd4bf',
    },
};

function CalloutIcon({ name, motionType }) {
    const common = 'w-4 h-4 shrink-0';

    if (motionType === 'bellRing') {
        return (
            <motion.svg
                animate={{ rotate: [0, -14, 14, -8, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
                className={common}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </motion.svg>
        );
    }

    switch (name) {
        case 'sync':
            return (
                <motion.svg
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    className={common}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </motion.svg>
            );
        case 'globe':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
            );
        case 'printer':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
            );
        case 'receipt':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                </svg>
            );
        case 'shield':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            );
        case 'fingerprint':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
            );
        case 'bot':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
            );
        case 'radar':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            );
        case 'layers':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            );
        case 'users':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            );
        case 'check':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        case 'key':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
            );
        case 'headphones':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0118 0v6M3 18a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5zm18 0a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5z" />
                </svg>
            );
        case 'play':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        case 'smartphone':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            );
        case 'sliders':
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
            );
        default:
            return (
                <svg className={common} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            );
    }
}

function ConnectorArrow({ side = 'left', color = '#34d399', isActive = false }) {
    const isLeft = side === 'left';
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 44 16"
            className={`hidden lg:block w-10 h-4 shrink-0 transition-opacity duration-200 ${
                isActive ? 'opacity-100' : 'opacity-45'
            }`}
        >
            {isLeft ? (
                <>
                    <line
                        x1="0"
                        y1="8"
                        x2="34"
                        y2="8"
                        stroke={color}
                        strokeWidth={isActive ? '2' : '1.5'}
                        strokeDasharray={isActive ? 'none' : '3 3'}
                    />
                    <path d="M29 3.5 L35.5 8 L29 12.5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="39" cy="8" r={isActive ? '3' : '2.2'} fill={color} />
                </>
            ) : (
                <>
                    <circle cx="5" cy="8" r={isActive ? '3' : '2.2'} fill={color} />
                    <path d="M15 3.5 L8.5 8 L15 12.5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <line
                        x1="10"
                        y1="8"
                        x2="44"
                        y2="8"
                        stroke={color}
                        strokeWidth={isActive ? '2' : '1.5'}
                        strokeDasharray={isActive ? 'none' : '3 3'}
                    />
                </>
            )}
        </svg>
    );
}

function AdCalloutCard({ callout, isActive, onClick, side = 'left' }) {
    const [synced, setSynced] = useState(false);
    const theme = CALLOUT_THEMES[callout.color] || CALLOUT_THEMES.emerald;

    useEffect(() => {
        if (callout.motionType !== 'offlineSync') return undefined;
        const interval = setInterval(() => {
            setSynced((prev) => !prev);
        }, 2400);
        return () => clearInterval(interval);
    }, [callout.motionType]);

    const card = (
        <motion.button
            type="button"
            onClick={onClick}
            animate={{ scale: isActive ? 1.02 : 1 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className={`flex-1 min-w-0 text-left rounded-xl p-3 border backdrop-blur-sm transition-all duration-200 flex items-center gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] ${
                isActive ? theme.cardActive : theme.cardIdle
            }`}
        >
            <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                    isActive ? theme.iconActive : theme.iconIdle
                }`}
            >
                <CalloutIcon name={callout.icon} motionType={callout.motionType} />
            </div>

            <div className="min-w-0 flex-1">
                <div className={`text-xs font-bold truncate flex items-center gap-1.5 ${isActive ? 'text-white' : theme.title}`}>
                    <span className="truncate">{callout.title}</span>
                    {callout.motionType === 'offlineSync' && (
                        <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                synced ? 'bg-emerald-400' : 'bg-amber-400'
                            }`}
                        />
                    )}
                </div>
                {callout.motionType === 'offlineSync' ? (
                    <div className="text-[11px] font-mono text-[#b4b5c6] truncate">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={synced ? 'online' : 'offline'}
                                initial={{ opacity: 0, y: 3 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.16 }}
                                className="inline-block"
                            >
                                {synced ? 'Online Cloud Synced' : 'Offline SQLite Active'}
                            </motion.span>
                        </AnimatePresence>
                    </div>
                ) : (
                    <div className="text-[11px] font-mono text-[#9a9bb0] truncate">{callout.micro}</div>
                )}
            </div>
        </motion.button>
    );

    return (
        <div className="flex items-center gap-1.5 w-full">
            {side === 'right' && <ConnectorArrow side="right" color={theme.stroke} isActive={isActive} />}
            {card}
            {side === 'left' && <ConnectorArrow side="left" color={theme.stroke} isActive={isActive} />}
        </div>
    );
}

function DeviceFrame({ device = 'pc', variant = 'card', title, children }) {
    const isModal = variant === 'modal';

    if (device === 'iphone') {
        return (
            <div
                className={`relative mx-auto flex flex-col bg-[#050508] border-[#2a2a3c] shadow-2xl overflow-hidden ${isModal
                    ? 'h-[400px] sm:h-[460px] aspect-[9/19] rounded-[34px] border-[5px] ring-1 ring-white/10'
                    : 'h-full aspect-[9/19] rounded-[24px] border-[3px] ring-1 ring-white/10'
                    }`}
            >
                {/* Dynamic Island */}
                <div
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 z-20 bg-[#050508] border border-[#1d1d2b] rounded-full flex items-center justify-end px-1.5 ${isModal ? 'top-2 w-16 h-4' : 'top-1.5 w-10 h-2.5'
                        }`}
                >
                    <span className={`rounded-full bg-[#1a2238] ${isModal ? 'w-1.5 h-1.5' : 'w-1 h-1'}`} />
                </div>

                {/* Screen */}
                <div className="relative flex-1 w-full h-full overflow-hidden bg-[#07070b]">
                    {children}
                </div>

                {/* Home Indicator */}
                <div
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 z-20 rounded-full bg-white/30 ${isModal ? 'bottom-1.5 w-16 h-1' : 'bottom-1 w-10 h-0.5'
                        }`}
                />
            </div>
        );
    }

    if (device === 'tablet') {
        return (
            <div
                className={`relative mx-auto w-full flex flex-col bg-[#050508] border-[#282838] shadow-2xl overflow-hidden ${isModal
                    ? 'max-w-2xl aspect-[16/10] rounded-[24px] border-[7px] ring-1 ring-white/10'
                    : 'max-w-[330px] aspect-[16/10] rounded-[16px] border-[4px] ring-1 ring-white/10'
                    }`}
            >
                {/* Tablet Front Camera */}
                <div
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#36364c] ${isModal ? 'top-1.5 w-1.5 h-1.5' : 'top-1 w-1 h-1'
                        }`}
                />

                {/* Screen */}
                <div className="relative flex-1 w-full h-full overflow-hidden bg-[#07070b]">
                    {children}
                </div>
            </div>
        );
    }

    // PC / Browser Frame
    return (
        <div
            className={`relative mx-auto w-full flex flex-col bg-[#0c0c12] border border-[#2a2a3c] shadow-2xl overflow-hidden ring-1 ring-white/5 ${isModal ? 'max-w-3xl rounded-xl' : 'max-w-[340px] rounded-xl'
                }`}
        >
            {/* Minimal Browser Top Bar */}
            <div
                aria-hidden="true"
                className={`bg-[#14141e] border-b border-[#222232] flex items-center justify-between shrink-0 ${isModal ? 'h-7 px-3.5' : 'h-5 px-2.5'
                    }`}
            >
                <div className="flex items-center gap-1.5">
                    <span className={`rounded-full bg-[#ff5f56]/75 ${isModal ? 'w-2.5 h-2.5' : 'w-1.5 h-1.5'}`} />
                    <span className={`rounded-full bg-[#ffbd2e]/75 ${isModal ? 'w-2.5 h-2.5' : 'w-1.5 h-1.5'}`} />
                    <span className={`rounded-full bg-[#27c93f]/75 ${isModal ? 'w-2.5 h-2.5' : 'w-1.5 h-1.5'}`} />
                </div>
                <div
                    className={`bg-[#0b0b10] border border-[#222232] rounded-md text-[#6c6d83] font-mono truncate text-center ${isModal ? 'px-4 py-0.5 text-[10px] max-w-[220px]' : 'px-2.5 py-0 text-[8px] max-w-[140px]'
                        }`}
                >
                    {title ? title.toLowerCase().replace(/\s+/g, '-') + '.app' : 'app.preview'}
                </div>
                <div className={isModal ? 'w-10' : 'w-6'} />
            </div>

            {/* Browser Screen */}
            <div className={`relative w-full overflow-hidden bg-[#07070b] ${isModal ? 'aspect-[16/9]' : 'aspect-[16/9]'}`}>
                {children}
            </div>
        </div>
    );
}

const SUBTRACK_LOCALES = {
    EN: {
        dir: 'ltr',
        label: 'Estimated Monthly Total',
        subLabel: 'Cloud & Telecom Subscriptions',
        monthlyAmount: '$14.99 / mo',
        yearlyNormalized: '$9.99 / mo',
        yearlyNote: 'Billed $119.88 / yr (normalized)',
        monthlyNote: 'Billed monthly • On-device',
    },
    AM: {
        dir: 'ltr',
        label: 'ወርሃዊ ግምት ድምር',
        subLabel: 'የደመና እና ቴሌኮም ክፍያዎች',
        monthlyAmount: '1,850 ETB / ወር',
        yearlyNormalized: '1,230 ETB / ወር',
        yearlyNote: 'በዓመት 14,760 ETB (የተከፋፈለ)',
        monthlyNote: 'ወርሃዊ ክፍያ • በስልክ ላይ የተቀመጠ',
    },
    AR: {
        dir: 'rtl',
        label: 'الإجمالي الشهري المقدر',
        subLabel: 'اشتراكات السحابة والاتصالات',
        monthlyAmount: '$14.99 / شهر',
        yearlyNormalized: '$9.99 / شهر',
        yearlyNote: 'تُدفع $119.88 / سنوياً (معدلة)',
        monthlyNote: 'فوترة شهرية • على الجهاز',
    },
};

function OfflineSyncBadge({ compact = false }) {
    const [synced, setSynced] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setSynced((prev) => !prev);
        }, 2800);
        return () => clearInterval(interval);
    }, []);

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border font-mono transition-colors duration-300 ${compact ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-[11px]'
                } ${synced
                    ? 'bg-[#00cc66]/12 border-[#00cc66]/35 text-[#00cc66]'
                    : 'bg-[#161622] border-[#2a2a3e] text-[#c5c6d8]'
                }`}
        >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${synced ? 'bg-[#00cc66]' : 'bg-amber-400'
                        }`}
                />
                <span
                    className={`relative inline-flex rounded-full h-1.5 w-1.5 ${synced ? 'bg-[#00cc66]' : 'bg-amber-400'
                        }`}
                />
            </span>
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={synced ? 'synced' : 'offline'}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="whitespace-nowrap"
                >
                    {synced ? 'Synced to Cloud' : 'Offline-First SQLite'}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

function SubtrackInteractivePreview() {
    const [lang, setLang] = useState('EN');
    const [billing, setBilling] = useState('monthly');
    const current = SUBTRACK_LOCALES[lang];
    const displayedCost = billing === 'monthly' ? current.monthlyAmount : current.yearlyNormalized;
    const displayedNote = billing === 'monthly' ? current.monthlyNote : current.yearlyNote;

    return (
        <div className="bg-[#09090d] border border-[#1a1a26] rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#00cc66]">
                    // Live Localization &amp; Cost Engine Preview
                </span>

                <div className="flex items-center gap-2 flex-wrap">
                    {/* Language / Direction Switcher */}
                    <div className="inline-flex bg-[#12121a] border border-[#222234] rounded-lg p-0.5 font-mono text-[11px]">
                        {[
                            { code: 'EN', label: 'EN' },
                            { code: 'AM', label: 'አማ' },
                            { code: 'AR', label: 'العربية' },
                        ].map((opt) => (
                            <button
                                key={opt.code}
                                type="button"
                                onClick={() => setLang(opt.code)}
                                className={`px-2.5 py-1 rounded-md transition-colors ${lang === opt.code
                                    ? 'bg-[#00cc66] text-black font-bold'
                                    : 'text-[#9a9bb0] hover:text-white'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>

                    {/* Billing Cycle Switcher */}
                    <div className="inline-flex bg-[#12121a] border border-[#222234] rounded-lg p-0.5 font-mono text-[11px]">
                        {['monthly', 'yearly'].map((cycle) => (
                            <button
                                key={cycle}
                                type="button"
                                onClick={() => setBilling(cycle)}
                                className={`px-2.5 py-1 rounded-md capitalize transition-colors ${billing === cycle
                                    ? 'bg-[#1e1e2e] text-[#00cc66] font-semibold'
                                    : 'text-[#8f90a2] hover:text-white'
                                    }`}
                            >
                                {cycle}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <motion.div
                layout
                dir={current.dir}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="bg-[#0f0f14] border border-[#1e1e2d] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
                <div className="space-y-0.5">
                    <div className="text-xs font-mono text-[#00cc66] flex items-center gap-2">
                        <span>{current.dir === 'rtl' ? 'RTL' : 'LTR'}</span>
                        <span className="text-[#4a4a60]">•</span>
                        <span>{current.subLabel}</span>
                    </div>
                    <div className="text-sm font-semibold text-white">{current.label}</div>
                    <div className="text-xs text-[#8f90a2]">{displayedNote}</div>
                </div>

                <div className="font-mono text-xl sm:text-2xl font-bold text-[#00cc66] shrink-0">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                            key={`${lang}-${billing}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18, ease: EASE_OUT }}
                            className="inline-block"
                        >
                            {displayedCost}
                        </motion.span>
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}

function ProjectModal({ project, onClose }) {
    const screenshots = project.images && project.images.length > 0 ? project.images : [FALLBACK_IMAGE];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const closeBtnRef = useRef(null);

    const primaryHref = project.download_link || project.live_link;
    const primaryLabel = project.download_link ? 'Download App (APK)' : 'Live App';

    useEffect(() => {
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeBtnRef.current?.focus();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft' && screenshots.length > 1) {
                setDirection(-1);
                setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
            }
            if (e.key === 'ArrowRight' && screenshots.length > 1) {
                setDirection(1);
                setCurrentIndex((prev) => (prev + 1) % screenshots.length);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
            if (previousFocus && typeof previousFocus.focus === 'function') {
                previousFocus.focus();
            }
        };
    }, [onClose, screenshots.length]);

    const goToIndex = (nextIdx) => {
        setDirection(nextIdx >= currentIndex ? 1 : -1);
        setCurrentIndex(nextIdx);
    };

    const handlePrev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    };

    const handleNext = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    };

    const handleDragEnd = (_event, info) => {
        if (screenshots.length <= 1) return;
        if (info.offset.x < -45) handleNext();
        else if (info.offset.x > 45) handlePrev();
    };

    return createPortal(
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} case study`}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0f0f14] border border-[#1e1e2d] rounded-2xl max-w-6xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative my-auto custom-scrollbar"
            >
                {/* Sticky Modal Header */}
                <div className="sticky top-0 z-20 bg-[#0f0f14]/95 backdrop-blur-md border-b border-[#1a1a26] px-6 py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono tracking-wider font-semibold bg-[#00cc66]/10 text-[#00cc66] border border-[#00cc66]/25 px-2.5 py-0.5 rounded-full uppercase">
                                {project.category}
                            </span>
                            {project.id === 'melegna-pos' ? (
                                <OfflineSyncBadge compact />
                            ) : (
                                project.outcome_tag && (
                                    <span className="text-[10px] font-mono bg-[#161622] text-[#b4b5c6] border border-[#222234] px-2.5 py-0.5 rounded-full">
                                        {project.outcome_tag}
                                    </span>
                                )
                            )}
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-white truncate mt-1">
                            {project.title}
                            {project.subtitle ? (
                                <span className="text-sm font-normal text-[#8f90a2] hidden sm:inline"> — {project.subtitle}</span>
                            ) : null}
                        </h3>
                    </div>
                    <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={onClose}
                        className="text-[#8f90a2] hover:text-[#00cc66] font-mono text-xl p-2 rounded-lg hover:bg-[#161622] transition-colors active:scale-95 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                        aria-label="Close project case study"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-5 sm:p-6 space-y-6">
                    {/* Commercial Ad Spotlight: Left Callouts + Arrows | Center Device | Arrows + Right Callouts */}
                    {(() => {
                        const callouts = project.ad_callouts || [];
                        const splitAt = Math.ceil(callouts.length / 2);
                        const leftCallouts = callouts.slice(0, splitAt);
                        const rightCallouts = callouts.slice(splitAt);
                        const activeCalloutIdx = callouts.length > 0 ? currentIndex % callouts.length : -1;

                        return (
                            <div className="space-y-4">
                                <div className="relative rounded-2xl bg-[#09090d] border border-[#1a1a26] p-4 sm:p-6 overflow-hidden">
                                    {/* Subtle Spotlight Glow */}
                                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,102,0.08),transparent_60%)]" />

                                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-2">
                                        {/* Left Colored Callouts + Connector Arrows (Desktop) */}
                                        <div className="hidden lg:flex lg:col-span-3 flex-col gap-3.5">
                                            {leftCallouts.map((c, idx) => (
                                                <AdCalloutCard
                                                    key={c.title}
                                                    callout={c}
                                                    side="left"
                                                    isActive={activeCalloutIdx === idx}
                                                    onClick={() => goToIndex(idx % screenshots.length)}
                                                />
                                            ))}
                                        </div>

                                        {/* Center Device Frame + Bold Left/Right Slide Arrows */}
                                        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[260px]">
                                            {screenshots.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={handlePrev}
                                                    className="absolute left-0 sm:left-1 z-20 w-10 h-10 rounded-full bg-[#111116]/95 border border-[#2a2a3e] hover:border-[#00cc66] text-white hover:text-[#00cc66] flex items-center justify-center transition-all active:scale-95 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                                                    aria-label="Previous screenshot"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                                    </svg>
                                                </button>
                                            )}

                                            <div className="w-full px-11 sm:px-12 flex items-center justify-center">
                                                <DeviceFrame device={project.device} variant="modal" title={project.title}>
                                                    <AnimatePresence mode="wait" custom={direction}>
                                                        <motion.img
                                                            key={screenshots[currentIndex]}
                                                            src={screenshots[currentIndex]}
                                                            alt={`${project.title} screen ${currentIndex + 1} of ${screenshots.length}`}
                                                            custom={direction}
                                                            initial={{ opacity: 0, x: direction * 24 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            exit={{ opacity: 0, x: direction * -24 }}
                                                            transition={{ duration: 0.22, ease: EASE_OUT }}
                                                            drag={screenshots.length > 1 ? 'x' : false}
                                                            dragConstraints={{ left: 0, right: 0 }}
                                                            dragElastic={0.18}
                                                            onDragEnd={handleDragEnd}
                                                            className="w-full h-full object-contain bg-[#07070b] cursor-grab active:cursor-grabbing"
                                                            onError={(e) => {
                                                                e.currentTarget.src = FALLBACK_IMAGE;
                                                            }}
                                                        />
                                                    </AnimatePresence>
                                                </DeviceFrame>
                                            </div>

                                            {screenshots.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={handleNext}
                                                    className="absolute right-0 sm:right-1 z-20 w-10 h-10 rounded-full bg-[#111116]/95 border border-[#2a2a3e] hover:border-[#00cc66] text-white hover:text-[#00cc66] flex items-center justify-center transition-all active:scale-95 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                                                    aria-label="Next screenshot"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </button>
                                            )}

                                            <span className="absolute top-0 right-0 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 font-mono text-[11px] text-white/90 z-20">
                                                {currentIndex + 1} / {screenshots.length}
                                            </span>
                                        </div>

                                        {/* Right Connector Arrows + Colored Callouts (Desktop) */}
                                        <div className="hidden lg:flex lg:col-span-3 flex-col gap-3.5">
                                            {rightCallouts.map((c, idx) => (
                                                <AdCalloutCard
                                                    key={c.title}
                                                    callout={c}
                                                    side="right"
                                                    isActive={activeCalloutIdx === splitAt + idx}
                                                    onClick={() => goToIndex((splitAt + idx) % screenshots.length)}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mobile / Tablet Responsive Colored Callouts Grid */}
                                    {callouts.length > 0 && (
                                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 lg:hidden">
                                            {callouts.map((c, idx) => (
                                                <AdCalloutCard
                                                    key={c.title}
                                                    callout={c}
                                                    side="mobile"
                                                    isActive={activeCalloutIdx === idx}
                                                    onClick={() => goToIndex(idx % screenshots.length)}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Thumbnails */}
                                {screenshots.length > 1 && (
                                    <div className="flex items-center justify-center gap-2.5 flex-wrap">
                                        {screenshots.map((src, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => goToIndex(idx)}
                                                aria-label={`View screenshot ${idx + 1}`}
                                                className={`w-16 h-11 rounded-lg overflow-hidden border transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] ${
                                                    currentIndex === idx
                                                        ? 'border-[#00cc66] ring-2 ring-[#00cc66]/40 opacity-100 scale-105'
                                                        : 'border-[#1e1e2d] opacity-55 hover:opacity-95'
                                                }`}
                                            >
                                                <img
                                                    src={src}
                                                    alt={`${project.title} thumbnail ${idx + 1}`}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.currentTarget.src = FALLBACK_IMAGE;
                                                    }}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* Domain-specific interactive preview for subtrack */}
                    {project.id === 'subtrack' && <SubtrackInteractivePreview />}

                    {/* Structured Highlights */}
                    <div className="grid md:grid-cols-12 gap-4">
                        <div className="md:col-span-5 bg-[#09090d] border border-[#1a1a26] rounded-xl p-4 space-y-2">
                            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#00cc66]">
                                // What It Solves
                            </h4>
                            <p className="text-sm text-[#c5c6d8] leading-relaxed">
                                {project.what_it_solves || project.summary}
                            </p>
                        </div>

                        <div className="md:col-span-7 bg-[#09090d] border border-[#1a1a26] rounded-xl p-4 space-y-2.5">
                            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#00cc66]">
                                // Architecture &amp; Key UX
                            </h4>
                            <ul className="space-y-2">
                                {(project.architecture_ux || []).map((point, idx) => (
                                    <li key={idx} className="text-xs sm:text-sm text-[#a0a2b8] flex items-start gap-2.5 leading-relaxed">
                                        <span className="w-1.5 h-1.5 bg-[#00cc66] rounded-full mt-2 shrink-0" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Full Tech Stack */}
                    {project.tech_stack && project.tech_stack.length > 0 && (
                        <div className="space-y-2.5">
                            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#00cc66]">
                                // Tech Stack
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tech_stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs font-mono bg-[#161622] text-[#e1e2ee] border border-[#222234] px-3 py-1 rounded-full"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Direct Links */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t border-[#1a1a26] pt-5 font-mono text-xs">
                        {primaryHref && (
                            <a
                                href={primaryHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#00cc66] hover:bg-[#00e673] text-black font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-lg shadow-[#00cc66]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <span>{primaryLabel}</span>
                                <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
                            </a>
                        )}
                        {project.github_link && (
                            <a
                                href={project.github_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#161622] hover:bg-[#1d1d2d] text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] border border-[#222234] hover:border-[#00cc66]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                            >
                                <span>View on GitHub</span>
                                <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>,
        document.body
    );
}

function ProjectCard({ project, index, onOpenModal }) {
    const screenshots = project.images && project.images.length > 0 ? project.images : [FALLBACK_IMAGE];
    const [currentImgIndex, setCurrentImgIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const primaryHref = project.download_link || project.live_link;
    const primaryLabel = project.download_link ? 'APK Download' : 'Live App';
    const visibleStack = (project.tech_stack || []).slice(0, 4);
    const extraStackCount = Math.max(0, (project.tech_stack || []).length - 4);

    useEffect(() => {
        if (!isHovered || screenshots.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentImgIndex((prev) => (prev + 1) % screenshots.length);
        }, 1400);

        return () => clearInterval(interval);
    }, [isHovered, screenshots.length]);

    return (
        <motion.article
            layout="position"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.16), ease: EASE_OUT }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="bg-[#0f0f14] border border-[#1e1e2d] hover:border-[#00cc66]/50 rounded-2xl p-5 flex flex-col justify-between transition-colors duration-300 group shadow-xl hover:shadow-[#00cc66]/5 relative overflow-hidden"
        >
            <div className="space-y-4">
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[10px] font-mono tracking-wider font-semibold bg-[#00cc66]/10 text-[#00cc66] border border-[#00cc66]/25 px-2.5 py-1 rounded-full uppercase truncate">
                            {project.category}
                        </span>
                        {project.featured && (
                            <span className="text-[10px] font-mono bg-[#161622] text-[#e1e2ee] border border-[#2a2a3e] px-2.5 py-1 rounded-full shrink-0">
                                Featured
                            </span>
                        )}
                    </div>
                    {project.id === 'melegna-pos' ? (
                        <OfflineSyncBadge compact />
                    ) : (
                        project.outcome_tag && (
                            <span className="font-mono text-[10px] text-[#7a7b93] truncate">
                                {project.outcome_tag}
                            </span>
                        )
                    )}
                </div>

                {/* Visual Thumbnail inside Matched Device Frame */}
                <button
                    type="button"
                    onClick={() => onOpenModal(project)}
                    aria-label={`Open ${project.title} gallery and details`}
                    className="w-full h-64 sm:h-72 relative overflow-hidden rounded-xl bg-[#09090d] border border-[#1a1a26] group-hover:border-[#00cc66]/35 transition-colors p-3 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                >
                    <div className="w-full h-full flex items-center justify-center">
                        <DeviceFrame device={project.device} variant="card" title={project.title}>
                            <img
                                src={screenshots[currentImgIndex]}
                                alt={`${project.title} preview ${currentImgIndex + 1}`}
                                loading="lazy"
                                decoding="async"
                                className={`w-full h-full ${project.device === 'iphone' || project.device === 'tablet'
                                    ? 'object-contain bg-[#07070b]'
                                    : 'object-cover object-top'
                                    }`}
                                onError={(e) => {
                                    e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                            />
                        </DeviceFrame>
                    </div>

                    {/* Subtle Image Count Badge */}
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white z-20">
                        {screenshots.length} screens
                    </span>

                    {/* Dot Indicators */}
                    {screenshots.length > 1 && (
                        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 z-20">
                            {screenshots.map((_, dotIdx) => (
                                <span
                                    key={dotIdx}
                                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${currentImgIndex === dotIdx ? 'bg-[#00cc66] scale-125' : 'bg-white/35'
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </button>

                {/* Title & Crisp 1–2 Line Summary */}
                <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00cc66] transition-colors">
                        <button
                            type="button"
                            onClick={() => onOpenModal(project)}
                            className="text-left focus:outline-none focus-visible:underline"
                        >
                            {project.title}
                        </button>
                    </h3>
                    <p className="text-sm text-[#9a9bb0] leading-relaxed line-clamp-2">
                        {project.summary}
                    </p>
                </div>

                {/* Compact Tech Stack Tags (max 4 visible on card) */}
                <div className="flex flex-wrap gap-1.5">
                    {visibleStack.map((tech) => (
                        <span
                            key={tech}
                            className="text-[11px] font-mono bg-[#161622] text-[#b4b5c6] border border-[#222234] px-2.5 py-0.5 rounded-md"
                        >
                            {tech}
                        </span>
                    ))}
                    {extraStackCount > 0 && (
                        <span className="text-[11px] font-mono bg-[#09090d] text-[#7a7b93] border border-[#1a1a26] px-2 py-0.5 rounded-md">
                            +{extraStackCount}
                        </span>
                    )}
                </div>
            </div>

            {/* Action Buttons with Tactile Micro-Feedback */}
            <div className="grid grid-cols-3 gap-2 border-t border-[#1a1a26] pt-4 mt-5 font-mono text-[11px]">
                {primaryHref && (
                    <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-[#00cc66] hover:bg-[#00e673] text-black font-bold transition-all duration-200 active:scale-[0.97] truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <span className="truncate">{primaryLabel}</span>
                        <span className="inline-block shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
                    </a>
                )}
                <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-[#161622] hover:bg-[#1e1e2e] text-white font-semibold transition-all duration-200 active:scale-[0.97] border border-[#222234] hover:border-[#00cc66]/40 truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                >
                    <span className="truncate">GitHub</span>
                    <span className="inline-block shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
                </a>
                <button
                    type="button"
                    onClick={() => onOpenModal(project)}
                    className="group/btn inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-transparent hover:bg-[#161622] text-[#00cc66] font-semibold transition-all duration-200 active:scale-[0.97] border border-[#1e1e2d] hover:border-[#00cc66]/40 truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66]"
                >
                    <span>Details</span>
                </button>
            </div>
        </motion.article>
    );
}

export default function Projects({ projects, capabilities }) {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter);

    return (
        <div className="space-y-24 md:space-y-32">
            {/* Featured Projects Showcase */}
            <section id="projects" className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#181820] pb-5">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#00cc66]">// Selected Work</p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                            Featured Projects
                        </h2>
                    </div>

                    {/* Category Filter Tabs */}
                    <div
                        role="tablist"
                        aria-label="Project category filter"
                        className="inline-flex flex-wrap items-center gap-1.5 bg-[#0f0f14] border border-[#1e1e2d] p-1 rounded-xl font-mono text-xs self-start md:self-auto"
                    >
                        {FILTER_TABS.map((tab) => {
                            const isActive = activeFilter === tab;
                            return (
                                <button
                                    key={tab}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveFilter(tab)}
                                    className={`relative px-3.5 py-2 rounded-lg transition-colors active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00cc66] ${isActive ? 'text-black font-semibold' : 'text-[#9a9bb0] hover:text-white'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="projectFilterPill"
                                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                            className="absolute inset-0 bg-[#00cc66] rounded-lg z-0"
                                        />
                                    )}
                                    <span className="relative z-10">{tab}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, i) => (
                            <ProjectCard
                                key={project.id || i}
                                project={project}
                                index={i}
                                onOpenModal={setSelectedProject}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            {/* Grouped Capabilities Section */}
            <section id="capabilities" className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#181820] pb-5">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-[#00cc66]">// Engineering</p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                            Core Capabilities
                        </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#7a7b93]">
                        End-to-end delivery from UI polish to offline-first persistence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {capabilities.map((group, idx) => (
                        <motion.div
                            key={group.title}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.36, delay: idx * 0.06, ease: EASE_OUT }}
                            className="bg-[#0f0f14] border border-[#1e1e2d] hover:border-[#00cc66]/35 rounded-2xl p-6 space-y-4 transition-colors"
                        >
                            <div className="space-y-1.5">
                                <span className="font-mono text-[11px] text-[#00cc66] tracking-wider uppercase">
                                    {group.tag}
                                </span>
                                <h3 className="text-lg font-bold text-white">{group.title}</h3>
                                <p className="text-xs sm:text-sm text-[#8f90a2] leading-relaxed">
                                    {group.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-1">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="text-xs font-mono bg-[#161622] text-[#d2d3e0] border border-[#222234] px-3 py-1 rounded-lg"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Interactive Case Study Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
