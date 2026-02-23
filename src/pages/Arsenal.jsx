import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function MagneticPill({ children }) {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);

        gsap.to(ref.current, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 1,
            ease: 'power3.out',
        });
    };

    const handleMouseLeave = () => {
        gsap.to(ref.current, {
            x: 0,
            y: 0,
            duration: 1,
            ease: 'elastic.out(1, 0.3)',
        });
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="inline-block px-6 py-2 m-2 border border-ink text-ink rounded-full font-serif text-lg cursor-default hover:bg-ink hover:text-paper transition-colors duration-300"
        >
            {children}
        </div>
    );
}

export default function Arsenal() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const lines = gsap.utils.toArray('.horizontal-line');

        lines.forEach((line) => {
            gsap.fromTo(line,
                { width: "0%" },
                {
                    width: "100%",
                    ease: "power2.out",
                    duration: 1.5,
                    scrollTrigger: {
                        trigger: line,
                        start: "top 90%",
                        end: "bottom 60%",
                        scrub: true
                    }
                }
            );
        });
    }, { scope: containerRef });

    const categories = [
        { title: "Languages", skills: ["JavaScript (ES6+)", "TypeScript", "Java", "HTML5", "CSS3"] },
        { title: "Frontend", skills: ["React.js", "Redux Toolkit", "Bootstrap", "Tailwind CSS"] },
        { title: "Backend", skills: ["Node.js", "Express.js", "RESTful APIs", "JWT Auth"] },
        { title: "Databases", skills: ["MongoDB", "Supabase"] },
        { title: "Tools", skills: ["Git / GitHub", "Postman", "Figma", "Cursor IDE"] },
        { title: "Methods", skills: ["Agile", "Scrum", "CI/CD", "AI-Assisted Dev"] }
    ];

    return (
        <section id="arsenal" ref={containerRef} className="magazine-page py-24 bg-paper relative">
            <div className="max-w-7xl mx-auto flex flex-col items-start w-full">
                <h2 className="heading-large mb-16">04. The Arsenal</h2>

                <div className="w-full flex flex-col">
                    {categories.map((cat, i) => (
                        <div key={i} className="flex flex-col w-full relative">
                            <div className="horizontal-line h-px bg-ink/50 w-full mb-8"></div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-4 w-full items-center">
                                <div className="col-span-1 font-sans text-xl font-bold uppercase tracking-widest text-ink/70">
                                    {cat.title}
                                </div>
                                <div className="col-span-2 flex flex-wrap -ml-2">
                                    {cat.skills.map((skill, j) => (
                                        <MagneticPill key={j}>{skill}</MagneticPill>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="horizontal-line h-px bg-ink/50 w-full mt-4"></div>
                </div>
            </div>
        </section>
    );
}
