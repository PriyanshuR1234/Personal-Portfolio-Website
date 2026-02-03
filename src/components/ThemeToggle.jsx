import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="fixed top-4 right-4 z-50 p-3 rounded-full bg-opacity-20 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all"
            style={{
                backgroundColor: 'var(--dock-bg)',
                borderColor: 'var(--dock-border)',
                color: 'var(--text-primary)'
            }}
        >
            <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 0 : 180 }}
                transition={{ duration: 0.3 }}
            >
                {theme === 'dark' ? <FaMoon size={20} /> : <FaSun size={20} />}
            </motion.div>
        </button>
    );
};

export default ThemeToggle;
