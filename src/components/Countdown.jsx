import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = () => {
    const [time, setTime] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    // They met on Feb 14th, 2021
    const startDate = new Date('2021-02-14T00:00:00').getTime();

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = now - startDate;

            setTime({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="p-8 mt-12 mb-12">
            <div className="glass-card p-12 max-w-2xl mx-auto text-center">
                <h2 className="text-3xl font-light mb-8">Time we've shared together...</h2>
                <div className="flex gap-4 justify-center">
                    {Object.entries(time).map(([label, value]) => (
                        <div key={label} className="flex flex-col items-center">
                            <motion.span
                                key={value}
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="text-4xl font-bold text-primary"
                            >
                                {value}
                            </motion.span>
                            <span className="text-sm uppercase tracking-widest opacity-60">{label}</span>
                        </div>
                    ))}
                </div>
                <p className="mt-8 cursive text-2xl text-secondary opacity-80">...and many more to come! ❤️</p>
            </div>
        </div>
    );
};

export default Countdown;
