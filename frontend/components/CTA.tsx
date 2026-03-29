'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-32 px-6 container mx-auto relative flex flex-col items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-[600px] h-[600px] bg-gradient-to-r from-neon-green/10 to-neon-blue/10 blur-[100px] rounded-full"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 glass-panel border border-white/10 p-12 md:p-20 rounded-[3rem] text-center w-full max-w-5xl shadow-2xl"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
          Start Building Better <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">
            Habits Today
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
          Join thousands of others who are transforming their lives, one small habit at a time. The first step towards a better you begins here.
        </p>

        <Link href="/auth">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] transition-all duration-300 relative"
          >
            <span>Track Your Habits</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            
            {/* Subtle button border glow */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-neon-green to-neon-blue rounded-full blur opacity-20 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
