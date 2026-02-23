import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Cover() {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const portraitRef = useRef(null);
    const typoRef = useRef(null);

    useGSAP(() => {
        // Parallax effect on scroll
        gsap.to(textRef.current, {
            y: 150,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            },
        });

        gsap.to(portraitRef.current, {
            scale: 1.1,
            transformOrigin: "bottom center",
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            },
        });

        // Fade out editorial typography on scroll
        gsap.to(typoRef.current, {
            y: -50,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'center top',
                scrub: true,
            },
        });
    }, { scope: containerRef });

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden magazine-page flex flex-col items-center justify-start pt-[15vh]"
        >
            {/* Background massive masthead */}
            <div
                ref={textRef}
                className="absolute top-[20%] w-full flex flex-col items-center justify-center -z-10 select-none"
            >
                <h1 className="heading-massive text-ink text-center translate-y-[10vh]">
                    SUYASH
                </h1>
                <p className="font-serif text-lg tracking-[0.3em] uppercase mt-4 z-10">MERN Stack Developer</p>
            </div>

            {/* Editorial Typography Snippets */}
            <div ref={typoRef} className="absolute inset-0 w-full h-full pointer-events-none z-20 flex justify-between p-[max(2vh,4vw)] pb-12 items-end relative">

                {/* Top Left Vertical Text */}
                <div className="absolute top-[10vh] left-[max(2vh,4vw)] hidden sm:block">
                    <div className="font-sans text-[10px] md:text-xs tracking-[0.4em] text-ink/60 uppercase flex items-center space-x-4 mb-2 rotate-180" style={{ writingMode: 'vertical-rl' }}>
                        <span className="w-12 h-[1px] bg-ink/40 inline-block mb-4"></span>
                        Full Stack Developer
                    </div>
                </div>

                {/* Bottom Left */}
                <div className="w-[30%] md:w-[20%] flex flex-col items-start hidden sm:flex">
                    <span className="font-serif italic text-2xl md:text-3xl text-ink leading-tight mb-2">
                        Pune,<br />Maharashtra
                    </span>
                    <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] text-ink/60 uppercase border-t border-ink/20 pt-2 w-full">
                        Based In
                    </span>
                </div>

                {/* Bottom Right */}
                <div className="w-[45%] md:w-[35%] flex flex-col items-end text-right hidden sm:flex mix-blend-darken">
                    <p className="font-sans text-sm md:text-base leading-relaxed text-ink/80 mb-4">
                        Results-oriented Full Stack Developer with specialized expertise in the MERN stack. Passionate about integrating Generative AI into modern web architectures to solve complex user problems.
                    </p>
                    <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] text-ink/60 uppercase border-t border-ink/20 pt-2 w-full">
                        Overview
                    </span>
                </div>
            </div>

            {/* Foreground portrait */}
            <div className="absolute bottom-0 w-full h-full flex items-end justify-center pointer-events-none z-10 mix-blend-darken">
                <img
                    ref={portraitRef}
                    src="/cover.jpg"
                    onError={(e) => {
                        if (e.target.src.endsWith('.jpg')) {
                            e.target.src = '/cover.png';
                        }
                    }}
                    alt="Suyash Sandip Shinde"
                    className="w-full h-full object-cover origin-bottom"
                />
            </div>
        </section>
    );
}
