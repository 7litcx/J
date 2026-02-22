import React from 'react';
import { motion } from 'framer-motion';
import { Star, Music, Camera, Coffee } from 'lucide-react';

const reasons = [
    {
        icon: <Star className="text-primary" />,
        title: "Your Smile",
        description: "It lights up even the darkest of my days and makes everything feel okay."
    },
    {
        icon: <Music className="text-primary" />,
        title: "Your Voice",
        description: "The sweetest melody I've ever heard. I could listen to you talk forever."
    },
    {
        icon: <Camera className="text-primary" />,
        title: "Your Kindness",
        description: "The way you care for everyone around you shows how beautiful your soul is."
    },
    {
        icon: <Coffee className="text-primary" />,
        title: "Our Moments",
        description: "From simple chats to big adventures, every second with you is a treasure."
    }
];

const LoveCards = () => {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h2 className="text-4xl text-center mb-8 cursive text-secondary">A Few Things I Love About You...</h2>
            <div className="flex flex-wrap gap-8 justify-center">
                {reasons.map((reason, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-6 flex flex-col items-center text-center"
                        style={{ width: '280px' }}
                    >
                        <div className="mb-4 p-3 bg-white rounded-full shadow-inner">
                            {reason.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                        <p className="text-sm opacity-80 leading-relaxed">
                            {reason.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LoveCards;
