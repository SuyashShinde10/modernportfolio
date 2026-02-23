import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import MagazineButton from '../components/MagazineButton';

export default function Feature01() {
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
        <section id="feature-01" ref={containerRef} className="magazine-page py-32 bg-paper flex items-center justify-center min-h-[120vh]">
            <div className="max-w-[1440px] w-full grid grid-cols-1 lg:grid-cols-12 gap-16 item-center">

                {/* Left Side: Image (60%) */}
                <div className="lg:col-span-7 relative overflow-hidden h-[600px] border border-ink/20 group">
                    <div ref={curtainRef} className="absolute inset-0 bg-ink z-20 origin-top flex items-center justify-center">
                        <span className="font-serif tracking-widest text-paper/30 rotate-90 scale-150 uppercase text-9xl mix-blend-overlay">Reveal</span>
                    </div>
                    <img
                        ref={imageRef}
                        src="/wellbeing.png"
                        alt="Emergency and Mental Wellbeing"
                        className="w-full h-full object-cover object-top"
                    />
                </div>

                {/* Right Side: Text (40%) */}
                <div className="lg:col-span-5 flex flex-col justify-center font-sans">
                    <span className="text-sm tracking-[0.3em] font-serif uppercase mb-6 text-ink/60">07. Feature 01</span>
                    <h2 className="heading-large leading-[0.9] mb-8">Emergency & Mental Wellbeing</h2>
                    <div className="flex space-x-4 mb-8 text-xs font-bold uppercase tracking-widest">
                        <span className="px-3 py-1 border border-ink/30 rounded-full">MongoDB</span>
                        <span className="px-3 py-1 border border-ink/30 rounded-full">React.js</span>
                        <span className="px-3 py-1 border border-ink/30 rounded-full">Node.js</span>
                    </div>
                    <p className="text-lg leading-relaxed mb-6">
                        Developed a full-stack wellbeing platform under the Infosys SpringBoard Internship Program. Implemented real-time SOS alerts via WebSockets (Socket.io) to instantly notify emergency contacts. Built persistent data storage modules for exercise tracking and mental wellbeing resources.
                    </p>

                    <div className="mt-8">
                        <MagazineButton href="https://mental-wellbeing-app-cf86.vercel.app/">
                            View Live Demo
                        </MagazineButton>
                    </div>
                </div>

            </div>
        </section>
    );
}
