import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="relative z-10 bg-[var(--card-bg)]/50 backdrop-blur-md border-t border-[var(--glass-border)] pt-16 pb-8 mt-20">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Priyanshu Rajput</h2>
                        <p className="text-[var(--text-secondary)] max-w-sm leading-relaxed">
                            Building digital experiences with modern technologies. Focused on creating intuitive and performant web applications.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#home" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">Home</a></li>
                            <li><a href="#about" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">About</a></li>
                            <li><a href="#projects" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">Projects</a></li>
                            <li><a href="#contact" className="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">Connect</h3>
                        <div className="flex gap-4">
                            <a href="https://github.com/PriyanshuR1234" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:text-white hover:bg-[var(--accent-color)] transition-all">
                                <FaGithub size={20} />
                            </a>
                            <a href="https://linkedin.com/in/priyanshu-rajput" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:text-white hover:bg-[var(--accent-color)] transition-all">
                                <FaLinkedin size={20} />
                            </a>
                            <a href="mailto:priyanshurajput360@gmail.com" className="p-3 rounded-full bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:text-white hover:bg-[var(--accent-color)] transition-all">
                                <FaEnvelope size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--glass-border)] pt-8 text-center">
                    <p className="text-[var(--text-secondary)] text-sm">
                        © {new Date().getFullYear()} Priyanshu Rajput. Built with React & Neon Dreams.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
