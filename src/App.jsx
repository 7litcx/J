import React from 'react';
import { motion } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import BirthdayHero from './components/BirthdayHero';
import LoveCards from './components/LoveCards';
import Countdown from './components/Countdown';

const LoveLetter = () => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    className="p-16 max-w-3xl mx-auto text-center mb-24"
  >
    <div className="glass-card p-12 relative">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white p-2 rounded-full shadow-lg">
        💌
      </div>
      <h2 className="cursive text-4xl mb-6 text-primary">To my dearest,</h2>
      <p className="text-lg leading-relaxed mb-6 font-light">
        On this special day, I want you to know how much you mean to me.
        You are my best friend, my greatest supporter, and my everything.
        Every day with you is a gift, and I'm so lucky to have you in my life.
      </p>
      <p className="text-lg leading-relaxed mb-8 font-light">
        I hope this day is as amazing as you are. May all your dreams come true,
        and may we share many more birthdays together.
      </p>
      <p className="cursive text-4xl text-secondary">With all my love, Mo.</p>
    </div>
  </motion.div>
);

function App() {
  return (
    <div className="app-container">
      <FloatingHearts />

      <main>
        <BirthdayHero />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Countdown />
          <LoveCards />
          <LoveLetter />
        </motion.div>
      </main>

      <footer className="p-8 text-center text-sm opacity-50 font-light">
        Made with ❤️ for the world's best girlfriend
      </footer>
    </div>
  );
}

export default App;
