import React from 'react';

const Experience = () => {
    return (
        <section id="experience" className="min-h-screen py-20 px-4 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-[var(--accent-color)]">Experience</h2>

            <div className="relative border-l-2 border-[var(--dock-border)] ml-4 md:ml-0 space-y-12">
                <div className="relative pl-8 md:pl-12">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--accent-color)] shadow-[0_0_10px_var(--accent-color)]"></div>

                    <div className="bg-[var(--card-bg)] p-6 rounded-xl border border-white/5 hover:border-[var(--accent-color)] transition-colors duration-300">
                        <div className="flex flex-col md:flex-row justify-between mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-[var(--text-primary)]">Agentic AI/AI-ML Intern</h3>
                                <h4 className="text-[var(--accent-color)]">Urban Pulse Innovations Private Limited</h4>
                            </div>
                            <span className="text-sm text-[var(--text-secondary)] mt-2 md:mt-0">May 2025 - Present</span>
                        </div>

                        <ul className="list-disc list-inside space-y-2 text-[var(--text-secondary)]">
                            <li>Contributing as an Agentic AI/AIML Intern.</li>
                            <li>Focused on research and development for the youth-focused project, Broke Bro.</li>
                            <li>Gaining hands-on experience in building intelligent systems and innovative applications.</li>
                            <li>Contributed directly to product development and managed deliverables under a hybrid work model.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
