import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-16 relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative"
            >
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-xl md:text-2xl mb-4 text-[var(--accent-color)] font-medium tracking-wide"
                >
                    Hello, I'm
                </motion.h2>

                <div className="relative inline-block">
                    <motion.h1
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
                        className="text-5xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-[var(--accent-color)] to-purple-500 drop-shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                    >
                        Priyanshu Rajput
                    </motion.h1>
                </div>

                <motion.h3
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-2xl md:text-4xl mb-8 text-[var(--text-secondary)] font-light"
                >
                    Agentic AI & AIML Intern <span className="text-[var(--accent-color)]">@ Urban Pulse Innovations</span>
                </motion.h3>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="max-w-2xl mx-auto text-lg mb-12 text-[var(--text-secondary)] leading-relaxed"
                >
                    C++ | Web Developer | 3× Hackathon Winner | Tech Enthusiast
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="flex gap-6 justify-center"
                >
                    <a
                        href="#projects"
                        className="px-10 py-5 rounded-full bg-[var(--accent-color)] text-black text-lg font-bold hover:scale-105 hover:shadow-[0_0_30px_var(--accent-color)] transition-all duration-300"
                    >
                        <a className='p-7'> View Work</a>
                    </a>
                    <a
                        href="#contact"
                        className="px-10 py-5 rounded-full border border-[var(--accent-color)] text-[var(--accent-color)] text-lg font-bold hover:bg-[var(--accent-color)] hover:text-black hover:scale-105 transition-all duration-300 backdrop-blur-sm"
                    >
                        Contact Me
                    </a>
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                    animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"
                />
                <motion.div
                    animate={{ y: [0, 20, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
