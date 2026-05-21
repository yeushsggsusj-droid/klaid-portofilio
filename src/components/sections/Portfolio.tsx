'use client';

import { motion } from 'framer-motion';

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link: string;
}

const PortfolioCard = ({ item, index }: { item: PortfolioItem; index: number }) => {
  return (
    <motion.div
      className="glass-dark rounded-2xl overflow-hidden border border-neon-purple/20 hover:border-neon-purple/60 group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
    >
      {/* Image container */}
      <div className="relative h-48 bg-gradient-to-br from-neon-purple/10 to-neon-blue/10 overflow-hidden">
        <motion.div
          className="w-full h-full flex items-center justify-center text-6xl"
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring' }}
        >
          {item.image}
        </motion.div>
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
        <p className="text-gray-400 mb-4 text-sm">{item.description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {item.technologies.map((tech, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 bg-neon-purple/10 border border-neon-purple/30 text-neon-purple rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Button */}
        <motion.a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-neon-purple hover:text-neon-blue transition-colors text-sm font-semibold"
          whileHover={{ x: 5 }}
        >
          Открыть проект →
        </motion.a>
      </div>
    </motion.div>
  );
};

export function Portfolio() {
  const projects: PortfolioItem[] = [
    {
      id: 1,
      title: 'Garant Bot',
      description: 'P2P маркетплейс с системой гарантий, платежами и защитой покупателей',
      technologies: ['Python', 'Aiogram', 'PostgreSQL', 'FastAPI'],
      image: '🤖',
      link: '#',
    },
    {
      id: 2,
      title: 'E-commerce Platform',
      description: 'Полнофункциональный магазин с корзиной, платежами и админ-панелью',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      image: '🛍️',
      link: '#',
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Дашборд аналитики с красивыми графиками и real-time обновлениями',
      technologies: ['React', 'Chart.js', 'Node.js', 'MongoDB'],
      image: '📊',
      link: '#',
    },
    {
      id: 4,
      title: 'Web Parser',
      description: 'Высокопроизводительный парсер с сохранением данных и уведомлениями',
      technologies: ['Python', 'BeautifulSoup', 'PostgreSQL', 'Celery'],
      image: '🔍',
      link: '#',
    },
    {
      id: 5,
      title: 'SaaS Platform',
      description: 'Облачная платформа для управления проектами и командой',
      technologies: ['Next.js', 'TypeScript', 'Firebase', 'TailwindCSS'],
      image: '☁️',
      link: '#',
    },
    {
      id: 6,
      title: 'Chat Application',
      description: 'Real-time чат приложение с шифрованием и видеовызовами',
      technologies: ['React', 'WebSocket', 'Node.js', 'PostgreSQL'],
      image: '💬',
      link: '#',
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Background effect */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl pointer-events-none" />

        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-gray-400 text-lg">Избранные проекты, над которыми я работал</p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <PortfolioCard key={project.id} item={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
