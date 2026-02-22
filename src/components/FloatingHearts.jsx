import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Heart = ({ id, x, delay, size }) => (
  <motion.div
    initial={{ y: '100vh', x, opacity: 0, scale: 0 }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 1, 1, 0],
      scale: [0, size, size, 0],
      rotate: [0, 10, -10, 0]
    }}
    transition={{ 
      duration: 10, 
      delay, 
      repeat: Infinity,
      ease: "linear"
    }}
    className="absolute text-pink-400 pointer-events-none"
    style={{ left: x, fontSize: size }}
  >
    ❤️
  </motion.div>
);

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      size: `${10 + Math.random() * 30}px`
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="heart-animation overflow-hidden">
      {hearts.map(heart => (
        <Heart key={heart.id} {...heart} />
      ))}
    </div>
  );
};

export default FloatingHearts;
