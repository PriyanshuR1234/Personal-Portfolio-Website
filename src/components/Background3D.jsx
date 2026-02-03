import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const Background3D = () => {
    const canvasRef = useRef(null);
    const { theme } = useTheme();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const stars = [];
        const numStars = 200;

        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                z: Math.random() * canvas.width,
                o: '0.' + Math.floor(Math.random() * 99) + 1
            });
        }

        const animate = () => {
            // Theme-aware background
            ctx.fillStyle = theme === 'dark' ? "#050505" : "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            stars.forEach(star => {
                star.z -= 0.2; // Speed

                if (star.z <= 0) {
                    star.z = canvas.width;
                    star.x = Math.random() * canvas.width;
                    star.y = Math.random() * canvas.height;
                }

                const x = (star.x - canvas.width / 2) * (canvas.width / star.z);
                const y = (star.y - canvas.height / 2) * (canvas.width / star.z);
                const size = (1 - star.z / canvas.width) * 2.5; // Size based on depth

                const screenX = x + canvas.width / 2;
                const screenY = y + canvas.height / 2;

                if (screenX >= 0 && screenX <= canvas.width && screenY >= 0 && screenY <= canvas.height) {
                    ctx.beginPath();
                    // Theme-aware star color (Cyan for dark, Blue for light)
                    const starColor = theme === 'dark' ? "0, 255, 255" : "0, 123, 255";
                    ctx.fillStyle = "rgba(" + starColor + ", " + (1 - star.z / canvas.width) + ")";
                    ctx.arc(screenX, screenY, size > 0 ? size : 0, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme]); // Re-run effect when theme changes

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[-1] w-full h-full pointer-events-none"
        />
    );
};

export default Background3D;
