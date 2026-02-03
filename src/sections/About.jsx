import React from 'react';

const About = () => {
    return (
        <section id="about" className="min-h-screen py-20 px-4 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-[var(--accent-color)]">About Me</h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-lg text-[var(--text-secondary)]">
                    <p className='m-5'>
                        I’m a highly motivated B.Tech Computer Science student with a strong focus on Full-Stack Development,
                        dedicated to building effective, real-world solutions.
                    </p>
                    <p className="text-lg">
                        My practical experience comes from consistently delivering innovative applications in multiple hackathons,
                        utilizing modern web technologies like Node.js, React, and MongoDB. I also leverage Python to integrate
                        elements of AI/ML into my projects, enabling powerful, intelligent features.
                    </p>
                    <div className="p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 mt-8">
                        <h3 className="text-xl font-bold mb-4 text-[var(--text-primary)]">Education</h3>
                        <div className="mb-4">
                            <h4 className="font-bold">Meerut Institute of Engineering and Technology (MIET)</h4>
                            <p className="text-sm">B.Tech, Computer Science and Engineering (2023 - 2027)</p>
                            <p className="text-sm text-[var(--accent-color)]">CGPA: 8.76</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    {/* Placeholder for profile image or illustration */}
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--accent-color)] to-purple-600 opacity-20 absolute inset-0 blur-3xl"></div>
                    <div className="relative z-10 p-8 rounded-2xl bg-[var(--card-bg)] border border-white/10">
                        <h3 className="text-2xl font-bold mb-6 text-[var(--text-primary)]">Hackathon Triumphs</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="text-[var(--accent-color)]">🏆</span>
                                <div>
                                    <strong className="block text-[var(--text-primary)]">1st Place</strong>
                                    <span className="text-sm">Bharat Shiksha Expo Hackathon, Noida (2025)</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-[var(--accent-color)]">🥈</span>
                                <div>
                                    <strong className="block text-[var(--text-primary)]">1st Runner-Up</strong>
                                    <span className="text-sm">Trikon 2.0 Hackathon, MIET Meerut (2025)</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-[var(--accent-color)]">🥉</span>
                                <div>
                                    <strong className="block text-[var(--text-primary)]">2nd Runner-Up</strong>
                                    <span className="text-sm">Impact 2025 Hackathon (2024)</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
