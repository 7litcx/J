import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';

const BirthdayHero = () => {
    const triggerConfetti = () => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="glass-card p-8 p-16-md max-w-4xl w-full relative overflow-hidden"
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute opacity-20"
                    style={{ top: '-6rem', right: '-6rem', color: '#ffb3c1' }}
                >
                    <Heart size={300} fill="currentColor" />
                </motion.div>

                <motion.div
                    initial={{ scale: 0, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.3
                    }}
                    className="profile-container"
                >
                    <div className="profile-glow" />
                    <div className="profile-image-wrapper">
                        <img
                            src="/images/jana.png"
                            alt="Jana"
                            loading="eager"
                        />
                    </div>
                </motion.div>

                <h1 className="text-6xl text-8xl-md text-primary mb-6">
                    Happy Birthday, Jana
                </h1>

                <p className="text-xl font-light mb-8 max-w-2xl mx-auto">
                    To the girl who makes my world brighter and my heart fuller every single day.
                    Today is all about celebrating you and the beautiful soul you are.
                </p>

                <div className="flex flex-wrap gap-4 justify-center items-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={triggerConfetti}
                        className="px-8 py-4 bg-primary text-white rounded-full font-semibold flex items-center gap-2 shadow-lg"
                        style={{ padding: '1rem 2rem' }}
                    >
                        <Sparkles size={20} />
                        Celebrate Now
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white-50 text-primary border-2 border-primary rounded-full font-semibold"
                        style={{ padding: '1rem 2rem' }}
                    >
                        Our Memories
                    </motion.button>
                </div>

                <motion.div
                    className="mt-12 flex justify-center gap-8 text-secondary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    <div className="flex flex-col items-center">
                        <span className="text-4xl font-bold">Forever</span>
                        <span className="text-sm opacity-60">To Go</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-4xl font-bold">100%</span>
                        <span className="text-sm opacity-60">Love</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default BirthdayHero;
