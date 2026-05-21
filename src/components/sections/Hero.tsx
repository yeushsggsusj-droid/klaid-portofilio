'use client';

import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500 opacity-5 blur-3xl rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 flex items-center justify-between gap-12">
        {/* Left side - Text */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Status badge */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block text-sm text-purple-400 mb-4">Доступен для новых проектов</span>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-4">
              KLAID
            </h1>
            <h2 className="text-4xl md:text-5xl font-light text-purple-400 mb-6">
              FULLSTACK DEVELOPER
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Создаю высокопроизводительных ботов, веб-приложения и цифровые экосистемы. Мост между сложной логикой бэкенда и потрясающим дизайном фронтенда.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.a
              href="https://t.me/klaidpython"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors inline-block text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Начать проект
            </motion.a>
            <motion.a
              href="https://t.me/klaidpython"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-purple-500 text-purple-400 hover:bg-purple-500/10 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a11.944 11.944 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.365-1.337.185-.437-.148-1.289-.445-1.92-.629-.612-.14-1.112-.072-1.243.blank.127.197.756.232 1.947.538z"/>
              </svg>
              Связаться в Telegram
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right side - Stats */}
        <motion.div
          className="hidden lg:grid grid-cols-2 gap-8"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {[
            { number: '100+', label: 'Ботов и сайтов запущено' },
            { number: '40+', label: 'Положительных отзывов' },
            { number: '5+', label: 'Года опыта' },
            { number: '24/7', label: 'Поддержка проектов' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ delay: 0.6 + i * 0.1 }}
            >
              <div className="text-3xl font-bold text-purple-400 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
