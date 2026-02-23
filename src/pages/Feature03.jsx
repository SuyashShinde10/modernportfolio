import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import MagazineButton from '../components/MagazineButton';

export default function Feature03() {
    const containerRef = useRef(null);
    const curtainRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        gsap.to(curtainRef.current, {
            height: 0,
            ease: 'power3.inOut',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%',
                end: 'center center',
                scrub: true,
            }
        });

        gsap.from(imageRef.current, {
            scale: 1.2,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            }
        });
    }, { scope: containerRef });

    return (
        <section id="feature-03" ref={containerRef} className="magazine-page py-32 bg-paper flex items-center justify-center min-h-[120vh]">
            <div className="max-w-[1440px] w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                {/* Left Side: Image (60%) */}
                <div className="lg:col-span-7 relative overflow-hidden h-[600px] border border-ink/20 group">
                    <div ref={curtainRef} className="absolute inset-0 bg-ink z-20 origin-top flex items-center justify-center">
                        <span className="font-serif tracking-widest text-paper/30 rotate-90 scale-150 uppercase text-9xl mix-blend-overlay">Reveal</span>
                    </div>
                    <img
                        ref={imageRef}
                        src="/teamsync.png"
                        alt="TeamSync Application"
                        className="w-full h-full object-cover object-top"
                    />
                </div>

                {/* Right Side: Text (40%) */}
                <div className="lg:col-span-5 flex flex-col justify-center font-sans">
                    <span className="text-sm tracking-[0.3em] font-serif uppercase mb-6 text-ink/60">09. Feature 03</span>
                    <h2 className="heading-large leading-[0.9] mb-8">TeamSync</h2>
                    <div className="flex space-x-4 mb-8 text-xs font-bold uppercase tracking-widest">
                        <span className="px-3 py-1 border border-ink/30 rounded-full">ReactJS</span>
                        <span className="px-3 py-1 border border-ink/30 rounded-full">Node.js</span>
                        <span className="px-3 py-1 border border-ink/30 rounded-full">MongoDB</span>
                    </div>
                    <p className="text-lg leading-relaxed mb-6">
                        A comprehensive Employee Management System using the MERN Stack to digitize workforce tracking. Features complex backend logic for attendance tracking and payroll calculations, ensuring absolute data accuracy across user roles.
                    </p>

                    {/* TeamSync Live demo link wasn't perfectly specified in the master plan list initially (just the description), but I'll add the button just like the others. */}
                    <div className="mt-8">
                        <MagazineButton href="https://employee-management-sepia-sigma.vercel.app/">
                            View Live Demo
                        </MagazineButton>
                    </div>
                </div>

            </div>
        </section>
    );
}
