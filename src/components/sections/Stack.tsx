'use client';

import { motion } from 'framer-motion';

export function Stack() {
  const technologies = [
    { name: 'React', icon: '⚛️', color: 'neon-blue' },
    { name: 'Next.js', icon: '▲', color: 'neon-purple' },
    { name: 'TypeScript', icon: '📘', color: 'neon-blue' },
    { name: 'Node.js', icon: '🟢', color: 'neon-purple' },
    { name: 'Python', icon: '🐍', color: 'neon-blue' },
    { name: 'TailwindCSS', icon: '🎨', color: 'neon-cyan' },
    { name: 'PostgreSQL', icon: '🐘', color: 'neon-blue' },
    { name: 'Docker', icon: '🐳', color: 'neon-blue' },
    { name: 'FastAPI', icon: '⚡', color: 'neon-purple' },
    { name: 'MongoDB', icon: '🍃', color: 'neon-green' },
    { name: 'Redis', icon: '🔴', color: 'neon-pink' },
    { name: 'GraphQL', icon: '💎', color: 'neon-purple' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Background effect */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-gray-400 text-lg">Современные технологии для лучших решений</p>
        </motion.div>

        {/* Tech stack grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {technologies.map((tech, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="glass-dark rounded-xl p-6 border border-neon-purple/20 hover:border-neon-purple/60 transition-all text-center group cursor-pointer"
              whileHover={{
                scale: 1.1,
                boxShadow: '0 0 20px rgba(192, 132, 252, 0.3)',
              }}
            >
              <div className="text-4xl mb-3 inline-block group-hover:scale-110 transition-transform">
                {tech.icon}
              </div>
              <h3 className="font-semibold text-white group-hover:text-neon-purple transition-colors">
                {tech.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
