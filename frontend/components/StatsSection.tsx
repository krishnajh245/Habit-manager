'use client';

import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const lineData = [
  { name: 'Mon', completion: 40 },
  { name: 'Tue', completion: 55 },
  { name: 'Wed', completion: 45 },
  { name: 'Thu', completion: 70 },
  { name: 'Fri', completion: 65 },
  { name: 'Sat', completion: 85 },
  { name: 'Sun', completion: 90 },
];

const barData = [
  { name: 'Meditation', score: 85 },
  { name: 'Reading', score: 100 },
  { name: 'Workout', score: 40 },
  { name: 'Water', score: 20 },
];

export default function StatsSection() {
  return (
    <section className="py-20 px-6 container mx-auto bg-background">
      <div className="mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold tracking-tight mb-4"
        >
          Track Your <span className="text-neon-green">Growth</span>
        </motion.h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Visualize your momentum and stay accountable with interactive analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-6 rounded-3xl"
        >
          <h3 className="text-xl font-medium text-white mb-6">Weekly Consistency</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCompletion" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid #333', borderRadius: '12px' }}
                  itemStyle={{ color: '#39FF14' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="completion" 
                  stroke="#39FF14" 
                  fillOpacity={1} 
                  fill="url(#colorCompletion)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-panel p-6 rounded-3xl"
        >
          <h3 className="text-xl font-medium text-white mb-6">Habit Performance</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid #333', borderRadius: '12px' }}
                  itemStyle={{ color: '#00F0FF' }}
                />
                <Bar 
                  dataKey="score" 
                  fill="#00F0FF" 
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
