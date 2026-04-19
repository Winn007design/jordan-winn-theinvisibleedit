import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);
    const scale = useTransform(scrollY, [0, 500], [1, 1.2]);
    const y = useTransform(scrollY, [0, 500], [0, -100]);
    const skewX = useTransform(scrollY, [0, 500], [0, -10]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden">
            <div className="w-full">
                <div className="max-w-7xl mx-auto px-6 md:px-12 mb-6 overflow-hidden">
                    <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="text-sm md:text-base uppercase tracking-[0.3em] opacity-60">
                        Jordan Winn | Visual Design
                    </motion.p>
                </div>
                <div className="relative mb-24 md:mb-36">
                    <div className="relative overflow-hidden h-[200px] md:h-[280px] flex items-center">
                        <img src="/Screenshot 2026-04-15 at 16.34.01.png" alt="Jordan Winn Banner" className="absolute inset-0 w-full h-full object-cover object-center opacity-90" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-r from-cream/60 via-cream/10 to-transparent" />
                    </div>
                    <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-10">
                        <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
                            <motion.h1 style={{ opacity, scale, y, skewX }} initial={{ y: 20, opacity: 0 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="text-[14vw] md:text-[12vw] leading-[0.85] font-display font-bold text-ink origin-left uppercase">
                                <span className="block translate-y-[0.05em]">THE</span>
                                <span className="text-neutral-500/90 italic font-serif normal-case font-normal block -my-[0.2em] -translate-y-[0.05em] text-[1.1em] relative z-20">Invisible</span>
                                <span className="block -translate-y-[0.05em]">EDIT</span>
                            </motion.h1>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }} className="h-px bg-ink w-full origin-left" />
                </div>
                <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }} className="text-lg md:text-xl max-w-md leading-relaxed">
                        Specializing in high-end beauty, fashion, and commercial retouching. Blending technical precision with an artistic eye to elevate every frame.
                    </motion.p>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 1 }} className="flex justify-end">
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Scroll to explore</span>
                            <div className="w-px h-24 bg-ink/20 relative overflow-hidden">
                                <motion.div animate={{ y: [0, 96, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 left-0 w-full h-1/3 bg-ink" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}