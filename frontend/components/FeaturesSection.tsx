'use client';

import { motion } from 'framer-motion';
import { Target, TrendingUp, Zap, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: <Target className="w-8 h-8 text-neon-green" />,
    title: 'Build Consistency',
    description: 'Transform small daily actions into unbreakable behaviors over time.'
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-neon-blue" />,
    title: 'Track Progress',
    description: 'Monitor your streaks and watch your cumulative progress soar.'
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-400" />,
    title: 'Stay Motivated',
    description: 'Gamify your life with interactive milestones and visual rewards.'
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-purple-400" />,
    title: 'Visual Insights',
    description: 'Get deep analytics on your performance across all active habits.'
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-6 container mx-auto bg-background relative overflow-hidden">
      {/* Background glow element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Everything You Need to <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-green to-neon-blue">Succeed</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Our platform merges powerful analytics with premium design, ensuring you never miss a day again.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl hover:bg-white/5 transition-colors duration-300 group"
          >
            <div className="bg-black/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-gray-800">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
            <p className="text-gray-400 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
