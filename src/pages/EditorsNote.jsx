import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function EditorsNote() {
    const textRef = useRef(null);

    useGSAP(() => {
        // split the text or just stagger paragraphs
        const paragraphs = textRef.current.querySelectorAll('p, .split-line');

        gsap.from(paragraphs, {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: textRef.current,
                start: 'top 80%',
                end: 'bottom center',
                toggleActions: 'play none none reverse',
            }
        });
    }, { scope: textRef });

    return (
        <section id="editors-note" className="magazine-page py-24 bg-paper relative z-10">
            <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-center h-full min-h-[50vh]">
                {/* Left 4 columns: empty negative space (hidden on mobile) */}
                <div className="hidden md:flex col-span-12 md:col-span-4 flex-col items-start justify-start h-full">
                    <span className="font-serif tracking-widest text-sm uppercase sticky top-[10vh]">03. Editor's Note</span>
                </div>

                {/* Mobile Header */}
                <div className="flex md:hidden col-span-12 items-start justify-start">
                    <span className="font-serif tracking-widest text-sm uppercase">03. Editor's Note</span>
                </div>

                {/* Right 8 columns: hold the text */}
                <div ref={textRef} className="col-span-12 md:col-span-8 space-y-8 font-sans text-xl leading-[1.8]">
                    <h2 className="heading-large mb-12">The Narrative</h2>
                    <p className="split-line">
                        <span className="float-left text-7xl font-serif mr-4 mt-2 leading-[0.8]">R</span>
                        esults-oriented Full Stack Developer with specialized expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js). Proven track record of enhancing application scalability and boosting administrative efficiency through agile development practices.
                    </p>
                    <p className="split-line">
                        Passionate about integrating Generative AI into modern web architectures to solve complex user problems. Constantly exploring the boundaries between sophisticated design and uncompromising technical execution.
                    </p>
                </div>
            </div>
        </section>
    );
}
