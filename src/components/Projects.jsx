import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FILTER_TABS = ['All', 'Mobile App', 'Full-Stack', 'FinTech'];

function Lightbox({ screenshots, initialIndex, onClose }) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
            if (e.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % screenshots.length);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, screenshots.length]);

    useEffect(() => {
        if (!isHovered) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % screenshots.length);
        }, 1200);

        return () => clearInterval(interval);
    }, [isHovered, screenshots.length]);

    const handlePrev = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 select-none"
            onClick={onClose}
        >
            <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/70 hover:text-[#00cc66] text-3xl font-mono transition-colors p-2 z-50"
                aria-label="Close custom view"
            >
                ✕
            </button>

            <div className="relative max-w-4xl w-full aspect-video flex items-center justify-center">
                <button
                    onClick={handlePrev}
                    className="absolute left-2 md:-left-16 bg-[#111116]/80 border border-[#1e1e28] hover:border-[#00cc66] text-white p-3 rounded-full transition-all text-xl z-50 font-mono"
                    aria-label="Previous screenshot"
                >
                    &lt;
                </button>

                <div
                    className="w-full h-full overflow-hidden rounded-xl border border-[#222234] bg-[#0e0e12]"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onClick={(e) => e.stopPropagation()}
                >
                    <img
                        src={screenshots[currentIndex]}
                        alt="Zoomed preview"
                        className="w-full h-full object-contain"
                    />
                </div>

                <button
                    onClick={handleNext}
                    className="absolute right-2 md:-right-16 bg-[#111116]/80 border border-[#1e1e28] hover:border-[#00cc66] text-white p-3 rounded-full transition-all text-xl z-50 font-mono"
                    aria-label="Next screenshot"
                >
                    &gt;
                </button>
            </div>

            <div className="mt-4 font-mono text-xs text-[#5c5c6d]">
                {currentIndex + 1} / {screenshots.length}
            </div>
        </motion.div>
    );
}

function ProjectModal({ project, onClose }) {
    const screenshots = project.images || [];
    const [currentIndex, setCurrentIndex] = useState(0);
    const primaryHref = project.download_link || project.live_link;
    const primaryLabel = project.cta_label || (project.download_link ? 'Download App (APK)' : 'Live App');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0f0f14] border border-[#1e1e2d] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto"
            >
                <div className="sticky top-0 z-20 bg-[#0f0f14]/95 backdrop-blur-md border-b border-[#1a1a26] px-6 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[10px] font-mono tracking-wider font-semibold bg-[#161622] text-[#00cc66] border border-[#00cc66]/20 px-3 py-1 rounded-full uppercase shrink-0">
                            {project.stack_type}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-white truncate">
                            {project.title}
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-[#8f90a2] hover:text-[#00cc66] font-mono text-xl px-2 py-1 transition-colors shrink-0"
                        aria-label="Close project details"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {screenshots.length > 0 && (
                        <div className="space-y-3">
                            <div className="relative overflow-hidden rounded-xl bg-[#09090d] border border-[#1a1a26] aspect-video flex items-center justify-center">
                                <img
                                    src={screenshots[currentIndex]}
                                    alt={`${project.title} preview ${currentIndex + 1}`}
                                    className="w-full h-full object-contain"
                                />
                                {screenshots.length > 1 && (
                                    <>
                                        <button
                                            onClick={handlePrev}
                                            className="absolute left-3 bg-[#111116]/85 border border-[#222234] hover:border-[#00cc66] text-white px-3 py-1.5 rounded-full transition-all font-mono text-sm"
                                            aria-label="Previous screenshot"
                                        >
                                            &lt;
                                        </button>
                                        <button
                                            onClick={handleNext}
                                            className="absolute right-3 bg-[#111116]/85 border border-[#222234] hover:border-[#00cc66] text-white px-3 py-1.5 rounded-full transition-all font-mono text-sm"
                                            aria-label="Next screenshot"
                                        >
                                            &gt;
                                        </button>
                                    </>
                                )}
                            </div>
                            {screenshots.length > 1 && (
                                <div className="flex items-center justify-center gap-2 flex-wrap">
                                    {screenshots.map((src, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentIndex(idx)}
                                            className={`w-16 h-10 rounded-lg overflow-hidden border transition-all ${currentIndex === idx
                                                ? 'border-[#00cc66] ring-1 ring-[#00cc66]/50'
                                                : 'border-[#1e1e2d] opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#00cc66]">// Overview</h4>
                        <p className="text-sm text-[#b4b5c6] leading-relaxed">
                            {project.summary}
                        </p>
                    </div>

                    {project.highlights && project.highlights.length > 0 && (
                        <div className="space-y-3">
                            <h4 className="font-mono text-xs uppercase tracking-wider text-[#00cc66]">// Architecture &amp; Key Highlights</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {project.highlights.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-[#09090d] border border-[#1a1a26] rounded-xl p-4 space-y-1.5"
                                    >
                                        <div className="text-xs font-mono font-semibold text-white flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-[#00cc66] rounded-full flex-shrink-0" />
                                            {item.title}
                                        </div>
                                        <p className="text-xs text-[#8f90a2] leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {project.tech_stack && project.tech_stack.length > 0 && (
                        <div className="space-y-2">
                            <h4 className="font-mono text-xs uppercase tracking-wider text-[#00cc66]">// Tech Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tech_stack.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="text-[11px] font-mono bg-[#161622] text-[#d2d3e0] border border-[#222234] px-3 py-1 rounded-full"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t border-[#1a1a26] pt-5 font-mono text-xs">
                        {primaryHref && (
                            <a
                                href={primaryHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center py-2.5 px-4 rounded-lg bg-[#00cc66] hover:bg-[#00e673] text-black font-semibold transition-all shadow-lg shadow-[#00cc66]/15"
                            >
                                {primaryLabel} ↗
                            </a>
                        )}
                        {project.github_link && (
                            <a
                                href={project.github_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center py-2.5 px-4 rounded-lg bg-[#161622] hover:bg-[#1d1d2d] text-white transition-all border border-[#222234] hover:border-[#00cc66]/50"
                            >
                                GitHub Source ↗
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

function ProjectCard({ project, index }) {
    const screenshots = project.images && project.images.length > 0
        ? project.images
        : ['/images/hudhud1.png'];

    const [currentImgIndex, setCurrentImgIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const primaryHref = project.download_link || project.live_link;
    const primaryLabel = project.cta_label || (project.download_link ? 'Download App (APK)' : 'Live App');

    useEffect(() => {
        if (!isHovered || screenshots.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentImgIndex((prev) => (prev + 1) % screenshots.length);
        }, 1200);

        return () => clearInterval(interval);
    }, [isHovered, screenshots.length]);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="bg-[#0f0f14] border border-[#1e1e2d] hover:border-[#00cc66]/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 group shadow-xl hover:shadow-[#00cc66]/5 relative overflow-hidden"
            >
                {/* Subtle Glow Accent Header */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00cc66]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-4">
                    {/* Header Details */}
                    <div className="flex justify-between items-center gap-2">
                        <span className="text-[10px] font-mono tracking-wider font-semibold bg-[#161622] text-[#00cc66] border border-[#00cc66]/20 px-3 py-1 rounded-full uppercase truncate">
                            {project.stack_type}
                        </span>
                        <span className="font-mono text-xs text-[#4a4a60] font-semibold shrink-0">0{index + 1}.sh</span>
                    </div>

                    {/* Screenshot Showcase Container */}
                    <div
                        onClick={() => setIsLightboxOpen(true)}
                        className="relative mt-2 overflow-hidden rounded-xl bg-[#09090d] border border-[#1a1a26] group-hover:border-[#2a2a3e] transition-colors aspect-video cursor-zoom-in group/img"
                    >
                        <img
                            src={screenshots[currentImgIndex]}
                            alt={`${project.title} screenshot ${currentImgIndex + 1}`}
                            className="w-full h-full object-cover object-top opacity-90 group-hover/img:scale-105 transition-all duration-500"
                            onError={(e) => {
                                e.target.src = `https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop`;
                            }}
                        />

                        {/* Dot Navigation */}
                        {screenshots.length > 1 && (
                            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1.5 z-10 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                                {screenshots.map((_, dotIdx) => (
                                    <button
                                        key={dotIdx}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setCurrentImgIndex(dotIdx);
                                        }}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${currentImgIndex === dotIdx
                                            ? 'bg-[#00cc66] scale-125'
                                            : 'bg-white/30 hover:bg-white'
                                            }`}
                                        aria-label={`Go to screenshot ${dotIdx + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Project Title */}
                    <h3
                        onClick={() => setIsDetailOpen(true)}
                        className="text-xl font-bold text-white group-hover:text-[#00cc66] transition-colors cursor-pointer"
                    >
                        {project.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-[#8f90a2] leading-relaxed line-clamp-3">
                        {project.summary}
                    </p>

                    {/* Feature List */}
                    <ul className="space-y-1.5 pt-1">
                        {project.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="text-[11px] font-mono text-[#6c6d83] flex items-center gap-2 truncate">
                                <span className="w-1.5 h-1.5 bg-[#00cc66] rounded-full flex-shrink-0" />
                                <span className="truncate">{feature}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    {project.tech_stack && project.tech_stack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.tech_stack.map((tech, idx) => (
                                <span
                                    key={idx}
                                    className="text-[10px] font-mono bg-[#161622] text-[#a0a2b8] border border-[#222234] px-2 py-0.5 rounded-md"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer Action Links */}
                <div className="space-y-2 border-t border-[#1a1a26] pt-4 mt-5 font-mono text-xs">
                    <div className="flex items-center gap-2.5">
                        {primaryHref && (
                            <a
                                href={primaryHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center py-2 px-2 rounded-lg bg-[#161622] hover:bg-[#00cc66] text-white hover:text-black font-semibold transition-all border border-[#222234] hover:border-[#00cc66] truncate"
                            >
                                {primaryLabel} ↗
                            </a>
                        )}
                        <a
                            href={project.github_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 text-center py-2 px-2 rounded-lg bg-transparent hover:bg-[#161622] text-[#7a7b93] hover:text-white transition-all border border-[#1a1a26] hover:border-[#2e2e42] truncate"
                        >
                            GitHub Source ↗
                        </a>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsDetailOpen(true)}
                        className="w-full text-center py-1.5 rounded-lg bg-[#09090d] hover:bg-[#161622] text-[#00cc66]/85 hover:text-[#00cc66] transition-all border border-[#1a1a26] hover:border-[#00cc66]/30 text-[11px]"
                    >
                        Case Study &amp; Highlights →
                    </button>
                </div>
            </motion.div>

            <AnimatePresence>
                {isLightboxOpen && (
                    <Lightbox
                        screenshots={screenshots}
                        initialIndex={currentImgIndex}
                        onClose={() => setIsLightboxOpen(false)}
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isDetailOpen && (
                    <ProjectModal
                        project={project}
                        onClose={() => setIsDetailOpen(false)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}

export default function Projects({ projects, skills }) {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter((project) => {
            const cats = project.categories || [];
            return cats.includes(activeFilter) || (project.stack_type || '').toLowerCase().includes(activeFilter.toLowerCase());
        });

    return (
        <div className="space-y-20 md:space-y-32 max-w-7xl mx-auto px-4">
            <section id="projects" className="space-y-6 sm:space-y-8">
                <div className="border-b border-[#181820] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h2 className="text-xs uppercase font-mono tracking-widest text-[#5c5c6d]">
                        Projects
                    </h2>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        {FILTER_TABS.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveFilter(tab)}
                                className={`px-3 py-1.5 rounded-lg border transition-all ${activeFilter === tab
                                    ? 'bg-[#00cc66]/15 text-[#00cc66] border-[#00cc66]/40 font-semibold'
                                    : 'bg-[#0f0f14] text-[#7a7b93] border-[#1e1e2d] hover:text-white hover:border-[#2e2e42]'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {filteredProjects.map((project, i) => (
                        <ProjectCard key={project.id || i} project={project} index={i} />
                    ))}
                </div>
            </section>

            <section id="skills" className="space-y-8">
                <div className="border-b border-[#181820] pb-4">
                    <h2 className="text-xs uppercase font-mono tracking-widest text-[#5c5c6d]">
                        Skills
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(skills).map(([category, skillList]) => (
                        <div key={category} className="bg-[#0f0f14] border border-[#1e1e2d] rounded-xl p-5 space-y-3">
                            <h3 className="font-mono text-[11px] text-[#5c5c6d] uppercase tracking-wider">// {category}</h3>
                            <ul className="space-y-2 font-mono text-xs sm:text-sm">
                                {skillList.map((skill, idx) => (
                                    <li key={idx} className="text-white flex items-center gap-2 truncate">
                                        <span className="w-1 h-1 bg-[#00cc66] rounded-full flex-shrink-0"></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}