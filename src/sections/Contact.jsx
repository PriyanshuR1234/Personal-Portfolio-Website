import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="min-h-[70vh] py-20 px-4 flex flex-col justify-center items-center">
            <h2 className="text-4xl font-bold mb-12 text-center text-[var(--accent-color)]">Get In Touch</h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
                <a
                    href="mailto:priyanshurajput1386@gmail.com"
                    className="flex items-center gap-4 p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all group"
                >
                    <div className="p-4 rounded-full bg-white/5 group-hover:bg-[var(--accent-color)] group-hover:text-black transition-colors">
                        <FaEnvelope size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-primary)]">Email</h3>
                        <p className="text-[var(--text-secondary)]">priyanshurajput1386@gmail.com</p>
                    </div>
                </a>

                <a
                    href="tel:9368086988"
                    className="flex items-center gap-4 p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all group"
                >
                    <div className="p-4 rounded-full bg-white/5 group-hover:bg-[var(--accent-color)] group-hover:text-black transition-colors">
                        <FaPhone size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-primary)]">Phone</h3>
                        <p className="text-[var(--text-secondary)]">9368086988</p>
                    </div>
                </a>

                <a
                    href="https://www.linkedin.com/in/priyanshurajput-4b29322ab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all group"
                >
                    <div className="p-4 rounded-full bg-white/5 group-hover:bg-[var(--accent-color)] group-hover:text-black transition-colors">
                        <FaLinkedin size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-primary)]">LinkedIn</h3>
                        <p className="text-[var(--text-secondary)]">Connect on LinkedIn</p>
                    </div>
                </a>

                <a
                    href="https://github.com/PriyanshuR1234"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all group"
                >
                    <div className="p-4 rounded-full bg-white/5 group-hover:bg-[var(--accent-color)] group-hover:text-black transition-colors">
                        <FaGithub size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--text-primary)]">GitHub</h3>
                        <p className="text-[var(--text-secondary)]">View Projects</p>
                    </div>
                </a>
            </div>
        </section>
    );
};

export default Contact;
