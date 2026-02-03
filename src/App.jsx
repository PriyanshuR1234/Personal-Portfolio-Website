import React from 'react';
import Dock from './components/Dock';
import ThemeToggle from './components/ThemeToggle';
import Background3D from './components/Background3D';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

import Footer from './components/Footer';

function App() {
    return (
        <div className="relative pb-32 min-h-screen">
            <Background3D />
            <ThemeToggle />

            <main className="max-w-[1920px] mx-auto overflow-hidden">
                <Hero />
                <About />
                <Experience />
                <Skills />
                <Projects />
                <Contact />
            </main>

            <Footer />
            <Dock />
        </div>
    );
}

export default App;
