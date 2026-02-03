import React from 'react';
import LeetCodeStats from '../components/LeetCodeStats';
import GitHubStats from '../components/GitHubStats';

const Skills = () => {
    const skills = [
        { category: "Languages", items: ["C", "C++", "Python", "JavaScript", "HTML", "CSS"] },
        { category: "Web/App Stack", items: ["Node.js", "MongoDB", "React", "Express"] },
        { category: "Tools & Platforms", items: ["Git", "VS Code", "Google Cloud", "Gemini API", "n8n", "ElevenLabs"] },
        { category: "Core Concepts", items: ["OOP", "Data Structures & Algorithms", "System Design"] }
    ];

    return (
        <section id="skills" className="min-h-screen py-20 px-4 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-[var(--accent-color)]">Skills & Stats</h2>

            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
                <div className="flex-1 w-full lg:w-1/2 space-y-8">
                    <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Technical Proficiency</h3>
                    <div className="grid gap-6">
                        {skills.map((skillGroup, index) => (
                            <div key={index} className="p-6 rounded-xl bg-[var(--glass-bg)] backdrop-blur-sm border border-[var(--glass-border)] hover:border-[var(--accent-color)] transition-all duration-300 hover:bg-[var(--glass-bg)] hover:shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                                <h4 className="text-lg font-bold text-[var(--accent-color)] mb-4 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)] animate-pulse"></span>
                                    {skillGroup.category}
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {skillGroup.items.map((item, i) => (
                                        <span key={i} className="px-4 py-2 rounded-lg bg-[var(--glass-bg)] text-sm text-[var(--text-secondary)] border border-[var(--glass-border)] hover:border-[var(--accent-color)] hover:text-[var(--text-primary)] transition-all cursor-default hover:scale-105">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 w-full lg:w-1/2 space-y-8">
                    <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Coding Profiles</h3>

                    <div className="space-y-8">
                        <div>
                            <h4 className="text-lg font-semibold text-[var(--text-secondary)] mb-4 flex items-center gap-2">
                                <span className="w-2 h-8 bg-yellow-500 rounded-full"></span>
                                LeetCode
                            </h4>
                            <LeetCodeStats />
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold text-[var(--text-secondary)] mb-4 flex items-center gap-2">
                                <span className="w-2 h-8 bg-[var(--text-primary)] rounded-full"></span>
                                GitHub
                            </h4>
                            <GitHubStats />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
