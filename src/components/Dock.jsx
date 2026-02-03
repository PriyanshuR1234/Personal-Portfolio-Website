import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaHome, FaUser, FaBriefcase, FaCode, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import PropTypes from 'prop-types';

const Dock = () => {
    const mouseX = useMotionValue(null);

    return (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
            <div
                className="flex items-end h-16 gap-4 px-4 pb-3 bg-opacity-20 backdrop-blur-md rounded-2xl border border-white/10"
                style={{
                    backgroundColor: 'var(--dock-bg)',
                    borderColor: 'var(--dock-border)',
                }}
                onMouseMove={(e) => mouseX.set(e.pageX)}
                onMouseLeave={() => mouseX.set(null)}
            >
                <DockIcon mouseX={mouseX} icon={<FaHome />} label="Home" href="#home" />
                <DockIcon mouseX={mouseX} icon={<FaUser />} label="About" href="#about" />
                <DockIcon mouseX={mouseX} icon={<FaBriefcase />} label="Experience" href="#experience" />
                <DockIcon mouseX={mouseX} icon={<FaCode />} label="Projects" href="#projects" />
                <DockIcon mouseX={mouseX} icon={<FaEnvelope />} label="Contact" href="#contact" />
                <div className="w-px h-8 bg-white/20 mx-1 self-center" />
                <DockIcon mouseX={mouseX} icon={<FaGithub />} label="GitHub" href="https://github.com/PriyanshuR1234" external />
                <DockIcon mouseX={mouseX} icon={<FaLinkedin />} label="LinkedIn" href="https://www.linkedin.com/in/priyanshurajput-4b29322ab" external />
            </div>
        </div>
    );
};

const DockIcon = ({ mouseX, icon, label, href, external }) => {
    const ref = React.useRef(null);

    const distance = useTransform(mouseX, (val) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
    const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

    return (
        <motion.a
            ref={ref}
            href={href}
            target={external ? "_blank" : "_self"}
            rel={external ? "noopener noreferrer" : ""}
            style={{ width, height: width }}
            className="aspect-square rounded-full bg-gray-800/50 flex items-center justify-center text-white relative group cursor-pointer hover:bg-[var(--accent-color)] transition-colors duration-300"
        >
            <span className="text-xl">{icon}</span>
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {label}
            </span>
        </motion.a>
    );
};

DockIcon.propTypes = {
    mouseX: PropTypes.object,
    icon: PropTypes.node.isRequired,
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
    external: PropTypes.bool,
};

export default Dock;
