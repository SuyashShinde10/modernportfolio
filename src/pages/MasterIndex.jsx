import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const navigationItems = [
    { id: 'editors-note', label: '03. Editor\'s Note' },
    { id: 'arsenal', label: '04. The Arsenal' },
    { id: 'industry-features', label: '05. Industry Features' },
    { id: 'project-exhibit', label: '06. Project Exhibit' },
];

export default function MasterIndex({ lenisRef }) {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const [hoveredIdx, setHoveredIdx] = useState(null);

    useGSAP(() => {
        const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.3, ease: "power3" });
        const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.3, ease: "power3" });

        const handleMouseMove = (e) => {
            // Offset by half dimensions to center
            xTo(e.clientX - 100);
            yTo(e.clientY - 150);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const handleNavClick = (e, id) => {
        e.preventDefault();
        if (lenisRef.current) {
            lenisRef.current.scrollTo(`#${id}`, { offset: 0, duration: 1.5 });
        }
    };

    return (
        <section id="master-index" ref={containerRef} className="magazine-page flex flex-col items-center justify-center relative min-h-screen z-20 bg-paper">

            {/* Custom thumbnail cursor */}
            <div
                ref={cursorRef}
                className={`fixed top-0 left-0 w-[200px] h-[300px] pointer-events-none z-50 bg-ink/10 mix-blend-multiply transition-opacity duration-300 ${hoveredIdx !== null ? 'opacity-100' : 'opacity-0'}`}
            />

            <div className="w-full max-w-4xl flex flex-col border-t border-ink/20">
                {navigationItems.map((item, idx) => (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className="group relative flex w-full py-8 border-b border-ink/20 items-baseline"
                    >
                        <span className="font-serif text-2xl tracking-widest mr-8">
                            {item.label.split('.')[0]}.
                        </span>
                        <span className="heading-large relative transition-colors duration-300">
                            {item.label.split('.')[1]}
                            <span className="absolute left-0 top-[50%] w-0 h-[2px] bg-ink transition-all duration-500 ease-out group-hover:w-full" />
                        </span>
                    </a>
                ))}
            </div>
        </section>
    );
}
