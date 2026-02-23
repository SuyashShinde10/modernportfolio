import React, { useState } from 'react';

const projects = [
    { id: '1', title: 'Emergency Wellbeing', number: '01' },
    { id: '2', title: 'Residential Dashboard', number: '02' },
    { id: '3', title: 'TeamSync', number: '03' }
];

export default function ProjectExhibit() {
    const [hoveredIdx, setHoveredIdx] = useState(null);

    return (
        <section id="project-exhibit" className="magazine-page min-h-[80vh] bg-paper relative flex flex-col items-center justify-center overflow-hidden">

            {/* Massive watermark background */}
            {projects.map((proj, idx) => (
                <div
                    key={proj.id}
                    className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-700 ${hoveredIdx === idx ? 'opacity-10' : 'opacity-0'}`}
                >
                    <span className="text-[20vw] font-serif font-black text-ink uppercase text-center leading-none whitespace-nowrap">
                        {proj.title}
                    </span>
                </div>
            ))}

            <h2 className="text-sm font-sans tracking-[0.3em] uppercase mb-16 text-ink/50 relative z-10">
                06. Project Exhibit
            </h2>

            <div className="flex flex-col w-full max-w-4xl relative z-10">
                {projects.map((proj, idx) => (
                    <div
                        key={proj.id}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className="group py-10 border-b border-ink/20 flex flex-col md:flex-row items-baseline cursor-crosshair"
                    >
                        <span className="font-serif text-3xl md:text-5xl mr-12 text-ink/30 italic group-hover:text-accent transition-colors duration-300">
                            {proj.number}.
                        </span>
                        <span className="heading-large relative">
                            {proj.title}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
