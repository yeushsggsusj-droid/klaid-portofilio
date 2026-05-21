'use client';

import { motion } from 'framer-motion';

export function Services() {
  const technologies = [
    { name: 'TypeScript', icon: '📘' },
    { name: 'React', icon: '⚛️' },
    { name: 'Python', icon: '🐍' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'Redis', icon: '🔴' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Next.js', icon: '▲' },
    { name: 'FastAPI', icon: '⚡' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'TailwindCSS', icon: '🎨' },
    { name: 'GraphQL', icon: '💎' },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The Arsenal
          </h2>
        </motion.div>

        {/* Technologies grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-purple-500/10 transition-all group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, y: -5 }}
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">{tech.icon}</div>
              <div className="text-sm text-gray-400 group-hover:text-purple-400 transition-colors text-center">{tech.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
