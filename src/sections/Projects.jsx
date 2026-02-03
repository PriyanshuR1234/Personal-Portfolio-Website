import React from 'react';

const projects = [
    {
        title: "Decision Support System for Farmers",
        domain: "MERN Stack",
        tech: "React, Node.js, MongoDB, AI Integration",
        description: "Engineered a comprehensive platform for agricultural guidance, providing AI-powered crop recommendations, visualization of real-time market data, and detailed soil health monitoring.",
        link: "https://dss-for-farming.onrender.com/",
        image: "/dss.jpg"
    },
    {
        title: "E-Tongue",
        domain: "IoT & Full-Stack",
        tech: "React, Python, IoT Sensors, Data Viz",
        description: "Developed a complete solution featuring real-time data analysis from electronic tongue sensors, visualizing taste profiles and quality metrics on a dynamic dashboard.",
        link: "https://e-t-frontend.onrender.com/",
        image: "/etongue.jpg"
    },
    {
        title: "Criminal Detection Alert System",
        domain: "AI & Security",
        tech: "React, Python, OpenCV, Face Recognition",
        description: "Developed a complete solution featuring real-time face detection linked to a back-end system that triggers an immediate alert on a dynamic React dashboard."
    },
    {
        title: "AI Hotel Negotiation Agent",
        domain: "GenAI Agent",
        tech: "Gemini API, ElevenLabs, Python",
        description: "Built a voice-controlled agent leveraging the Gemini API and ElevenLabs to autonomously handle hotel price negotiations."
    }
];

const Projects = () => {
    return (
        <section id="projects" className="min-h-screen py-20 px-4 max-w-6xl mx-auto relative z-10">
            <h2 className="text-4xl font-bold mb-12 text-center text-[var(--accent-color)]">Key Projects</h2>

            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <a
                        key={index}
                        href={project.link || "#"}
                        target={project.link ? "_blank" : "_self"}
                        rel={project.link ? "noopener noreferrer" : ""}
                        className="group relative overflow-hidden rounded-xl bg-[var(--glass-bg)] backdrop-blur-sm border border-[var(--glass-border)] hover:border-[var(--accent-color)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] block"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                        {project.image && (
                            <div className="h-56 overflow-hidden relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-[var(--accent-color)] backdrop-blur-md px-3 py-1 rounded-full text-xs text-black font-bold border border-white/20 z-20 shadow-[0_0_10px_var(--accent-color)]">
                                    {project.domain}
                                </div>
                            </div>
                        )}
                        <div className="p-8 relative z-20">
                            <h3 className="text-2xl font-bold mb-3 text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors">
                                {project.title}
                            </h3>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.split(',').map((tech, i) => (
                                    <span key={i} className="px-3 py-1 rounded-full bg-[var(--glass-bg)] text-xs text-[var(--accent-color)] border border-[var(--glass-border)]">
                                        {tech.trim()}
                                    </span>
                                ))}
                            </div>
                            <p className="text-[var(--text-secondary)] text-sm leading-relaxed group-hover:text-white/80 transition-colors">
                                {project.description}
                            </p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default Projects;
