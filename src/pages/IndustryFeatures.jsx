import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function IndustryFeatures() {
    const containerRef = useRef(null);
    const leftContentRef = useRef(null);
    const rightContentRef = useRef(null);

    useGSAP(() => {
        // Pinning the left side only on desktop
        ScrollTrigger.matchMedia({
            "(min-width: 768px)": function () {
                ScrollTrigger.create({
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    pin: leftContentRef.current,
                    pinSpacing: false,
                    scrub: true,
                });
            }
        });
    }, { scope: containerRef });

    return (
        <section id="industry-features" ref={containerRef} className="relative w-full bg-paper text-ink min-h-screen">
            <div className="flex flex-col md:flex-row w-full h-full md:min-h-[200vh]">

                {/* Left Side - Pinned on Desktop */}
                <div ref={leftContentRef} className="w-full md:w-1/2 md:h-screen p-[max(2vh,4vw)] py-12 md:py-0 flex items-center justify-center border-b md:border-b-0 md:border-r border-ink/20">
                    <div className="flex flex-col">
                        <h2 className="heading-large leading-none mb-4">05. Industry<br />Features</h2>
                        <p className="font-sans text-xl tracking-widest uppercase mt-4 text-ink/70">Professional Experience</p>
                    </div>
                </div>

                {/* Right Side - Scrollable */}
                <div ref={rightContentRef} className="w-full md:w-1/2 flex flex-col p-[max(2vh,4vw)] pb-32">

                    {/* Experience Item 1 */}
                    <div className="min-h-[50vh] md:min-h-screen flex flex-col justify-center border-b border-ink/20 py-24">
                        <h3 className="text-4xl font-serif font-bold uppercase mb-2">Seven Mentor & Training Pvt. Ltd.</h3>
                        <p className="font-sans tracking-widest text-accent uppercase mb-8">Pune — July 2025 - Jan 2026</p>
                        <h4 className="text-2xl font-serif mb-6 italic">Full Stack Developer Intern</h4>
                        <ul className="list-disc list-inside space-y-4 font-sans text-lg text-ink/80">
                            <li>Developed "TeamSync", a comprehensive Employee Management System using the MERN Stack to digitize workforce tracking.</li>
                            <li>Implemented complex backend logic for attendance tracking and payroll calculations, ensuring data accuracy across user roles.</li>
                            <li>Recognized for rapid skill acquisition, quickly adapting to new React patterns and effectively collaborating with the engineering team to meet project milestones.</li>
                        </ul>
                    </div>

                    {/* Experience Item 2 */}
                    <div className="min-h-[50vh] md:min-h-screen flex flex-col justify-center py-24">
                        <h3 className="text-4xl font-serif font-bold uppercase mb-2">Aaryak Solutions Pvt. Ltd.</h3>
                        <p className="font-sans tracking-widest text-accent uppercase mb-8">Ratnagiri — Jan 2025 - Jul 2025</p>
                        <h4 className="text-2xl font-serif mb-6 italic">Software Developer Intern</h4>
                        <ul className="list-disc list-inside space-y-4 font-sans text-lg text-ink/80">
                            <li>Spearheaded development of the Smart Campus Recruitment System, streamlining the hiring process for students and recruiters.</li>
                            <li>Engineered a secure backend using Node.js and Express.js, implementing JWT-based authentication and GridFS resume storage, improving data security and retrieval speeds.</li>
                            <li>Collaborated within a 3-member Agile team to streamline workflows for TPOs and volunteers, resulting in a 25% increase in operational efficiency.</li>
                            <li>Translated complex requirements into deployable software, strictly adhering to the SDLC.</li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}
