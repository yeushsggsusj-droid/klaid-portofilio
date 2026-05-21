'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export function CoderFacts() {
  const [selected, setSelected] = useState(0);

  const facts = [
    {
      emoji: '☕',
      title: 'Топливо разработчика',
      description: 'Код пишется на кофе. Средний разработчик выпивает 5 кружек в день и выдает 5000 строк багов 💀',
      color: 'from-amber-500/20 to-yellow-500/20'
    },
    {
      emoji: '🐛',
      title: 'Features vs Bugs',
      description: 'Это не баг, это undocumented feature! Каждый четвертый баг становится фишкой, если документация написана красиво 📝',
      color: 'from-red-500/20 to-pink-500/20'
    },
    {
      emoji: '🌙',
      title: 'Ночные кодеры',
      description: 'Код, написанный после полуночи, работает в 10 раз лучше. Ученые не знают почему. Это магия 🪄',
      color: 'from-indigo-500/20 to-purple-500/20'
    },
    {
      emoji: '🔥',
      title: 'Production is testing',
      description: 'Кто вообще делает test environment? Сразу в production! Что может пойти не так? (спойлер: все) 💥',
      color: 'from-orange-500/20 to-red-500/20'
    },
    {
      emoji: '💎',
      title: 'Clean Code мем',
      description: 'Clean code? Я лучше напишу один 500-строчный файл с 10 уровнями вложенности. Зато прямо! 📚',
      color: 'from-cyan-500/20 to-blue-500/20'
    },
    {
      emoji: '🚀',
      title: 'Stack Overflow Hero',
      description: 'Скопировал с Stack Overflow - работает! Не знаю как и почему, но не трогаю. Это святое 🙏',
      color: 'from-emerald-500/20 to-green-500/20'
    },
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
            Про наших <span className="text-purple-400">кодеров</span> 👨‍💻
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Истины, которые знают все разработчики, но никто не хочет это признавать
          </p>
        </motion.div>

        {/* Facts container */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left - Selected fact */}
          <motion.div
            key={selected}
            className={`bg-gradient-to-br ${facts[selected].color} border border-purple-500/30 rounded-2xl p-8 md:p-12 flex flex-col justify-center min-h-96`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-7xl mb-6">{facts[selected].emoji}</div>
            <h3 className="text-3xl font-bold text-white mb-4">{facts[selected].title}</h3>
            <p className="text-xl text-gray-300 leading-relaxed">{facts[selected].description}</p>
          </motion.div>

          {/* Right - Fact list */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {facts.map((fact, index) => (
              <motion.button
                key={index}
                onClick={() => setSelected(index)}
                className={`p-4 rounded-lg text-left transition-all duration-300 ${
                  selected === index
                    ? 'bg-purple-500/30 border-2 border-purple-500 scale-105'
                    : 'bg-white/5 border border-purple-500/20 hover:bg-white/10'
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{fact.emoji}</span>
                  <div>
                    <div className="text-white font-semibold">{fact.title}</div>
                    <div className="text-gray-400 text-sm truncate">{fact.description.substring(0, 40)}...</div>
                  </div>
                  {selected === index && (
                    <motion.div
                      className="ml-auto text-purple-400 text-xl"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      ✓
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Fun quote */}
        <motion.div
          className="mt-16 text-center p-8 rounded-xl border border-purple-500/20 bg-purple-500/5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-300 italic">
            "Каждый программист знает, что когда он пишет код, будущему ему очень не понравится, что нынешний он написал" ✨
          </p>
        </motion.div>
      </div>
    </section>
  );
}
