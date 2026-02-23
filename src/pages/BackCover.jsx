import React, { useState } from 'react';

export default function BackCover() {
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        const form = e.target;
        const formData = new FormData(form);

        try {
            const response = await fetch('https://formsubmit.co/ajax/suyashshinde360@gmail.com', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            });

            if (response.ok) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <section id="back-cover" className="magazine-page min-h-screen bg-paper flex flex-col items-center justify-center py-24 relative overflow-hidden">

            {/* Top section: Education & Certifications */}
            <div className="flex flex-col md:flex-row w-full max-w-6xl justify-between border-y border-ink/20 py-16 mb-24 font-sans uppercase tracking-widest text-xs">

                {/* Education */}
                <div className="flex flex-col md:w-1/2 md:pr-12 md:border-r border-ink/20 mb-12 md:mb-0">
                    <h3 className="font-serif text-2xl font-bold tracking-normal italic mb-8 capitalize text-ink">Education</h3>
                    <div className="mb-8">
                        <h4 className="font-bold mb-2">Master of Computer Applications (MCA)</h4>
                        <p className="text-ink/60 mb-2">Finolex Academy of Management & Technology</p>
                        <p className="text-ink/40">Aug 2023 – June 2025 | CGPA: 8.35</p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-2">Bachelor of Computer Science</h4>
                        <p className="text-ink/60 mb-2">Kankavli College, Sindhudurg</p>
                        <p className="text-ink/40">June 2020 – April 2023 | CGPA: 9.20</p>
                    </div>
                </div>

                {/* Certifications */}
                <div className="flex flex-col md:w-1/2 md:pl-12">
                    <h3 className="font-serif text-2xl font-bold tracking-normal italic mb-8 capitalize text-ink">Certifications</h3>
                    <ul className="space-y-6">
                        <li>
                            <h4 className="font-bold mb-1">MERN Stack Certification</h4>
                            <p className="text-ink/60">SevenMentor Pvt. Ltd. (Jan 2026)</p>
                        </li>
                        <li>
                            <h4 className="font-bold mb-1">n8n Course: No Code AI Agent Builder</h4>
                            <p className="text-ink/60">Simplilearn (Aug 2025)</p>
                        </li>
                        <li>
                            <h4 className="font-bold mb-1">Generative AI Software Development</h4>
                            <p className="text-ink/60">Simplilearn (Jul 2025)</p>
                        </li>
                        <li>
                            <h4 className="font-bold mb-1">Prompt Engineering for Generative AI</h4>
                            <p className="text-ink/60">LinkedIn Learning (Jul 2024)</p>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Credits Layout Mimicking */}
            <div className="hidden md:flex text-center font-sans tracking-[0.4em] text-[10px] uppercase text-ink/40 mb-24 rotate-180 absolute left-4 h-[80%] flex-col justify-between" style={{ writingMode: 'vertical-rl' }}>
                <span>Print Noir Theme</span>
                <span>© 2026 Suyash Shinde</span>
                <span>Developed with Precision</span>
            </div>

            {/* Contact Form & Details */}
            <div className="w-full max-w-4xl px-8 flex flex-col items-center z-10 pt-8">
                <h2 className="heading-md md:heading-large mb-4 text-center">Contact Me</h2>
                <p className="font-sans mb-12 text-ink/80 max-w-xl text-center">
                    Have a project in mind, a question, or just want to say hi? Drop a message below or email me directly.
                </p>

                <form onSubmit={handleSubmit} className="w-full flex justify-center flex-col items-center space-y-12 font-sans max-w-2xl border-b border-ink/20 pb-16">
                    <input type="hidden" name="_subject" value="New Submission!" />
                    <input type="hidden" name="_captcha" value="false" />

                    <div className="w-full relative group">
                        <input
                            type="text"
                            name="name"
                            className="w-full bg-transparent border-b border-ink/40 py-4 outline-none focus:border-ink transition-colors placeholder-transparent peer text-lg text-ink"
                            placeholder="Name"
                            required
                        />
                        <label className="absolute left-0 -top-4 text-ink/60 font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:md:text-xs peer-focus:text-ink pointer-events-none">
                            YOUR NAME
                        </label>
                    </div>

                    <div className="w-full relative group">
                        <input
                            type="email"
                            name="email"
                            className="w-full bg-transparent border-b border-ink/40 py-4 outline-none focus:border-ink transition-colors placeholder-transparent peer text-lg text-ink"
                            placeholder="Email"
                            required
                        />
                        <label className="absolute left-0 -top-4 text-ink/60 font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:md:text-xs peer-focus:text-ink pointer-events-none">
                            EMAIL ADDRESS
                        </label>
                    </div>

                    <div className="w-full relative group pt-2">
                        <textarea
                            name="message"
                            rows="4"
                            className="w-full bg-transparent border-b border-ink/40 py-4 outline-none focus:border-ink transition-colors placeholder-transparent peer resize-none text-lg text-ink"
                            placeholder="Message"
                            required
                        ></textarea>
                        <label className="absolute left-0 -top-4 text-ink/60 font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-4 peer-focus:text-[10px] md:peer-focus:text-xs peer-focus:text-ink pointer-events-none">
                            YOUR MESSAGE
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="mt-8 border border-ink px-12 py-4 md:px-16 md:py-5 font-bold uppercase tracking-[0.2em] text-xs md:text-sm hover:bg-ink hover:text-paper transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
                    >
                        {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
                    </button>

                    <div className="min-h-[2rem]">
                        {status === 'success' && (
                            <p className="text-green-600 font-sans text-xs tracking-widest uppercase mt-4">Message Submitted succesfully</p>
                        )}
                        {status === 'error' && (
                            <p className="text-red-600 font-sans text-xs tracking-widest uppercase mt-4">Oops! Something went wrong.</p>
                        )}
                    </div>
                </form>

                {/* Direct Link and Socials */}
                <div className="mt-16 w-full flex flex-col items-center">
                    <h2 className="heading-md mb-8 hover:text-accent transition-colors duration-500 cursor-pointer lowercase">
                        <a href="mailto:suyashshinde360@gmail.com">suyashshinde360@gmail.com</a>
                    </h2>

                    <div className="flex space-x-12 font-sans font-bold text-sm tracking-widest uppercase">
                        <a href="https://www.linkedin.com/in/suyash-shinde-9ba15b2b8" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                            LinkedIn
                        </a>
                        <a href="https://github.com/SuyashShinde10" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
