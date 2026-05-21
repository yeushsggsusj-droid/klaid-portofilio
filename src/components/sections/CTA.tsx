'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Telegram link with form data
    const text = `Имя: ${formData.name}\nКонтакт: ${formData.contact}\nСообщение: ${formData.message}`;
    const telegramLink = `https://t.me/klaidpython?text=${encodeURIComponent(text)}`;
    window.open(telegramLink, '_blank');
  };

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
            Давайте создадим
            <br />
            <span className="text-purple-400">что-то грандиозное</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Готовы воплотить свою идею в жизнь? Будь то сложный Telegram бот, полномасштабное веб-приложение или кастомный скрипт — я готов к кодингу.
          </p>
        </motion.div>

        {/* Contact Section */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Social links */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="https://t.me/klaidpython"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-purple-500/10 transition-all group"
              whileHover={{ x: 10 }}
            >
              <div className="text-3xl group-hover:scale-110 transition-transform">📱</div>
              <div>
                <div className="text-white font-semibold">Личное сообщение</div>
                <div className="text-gray-400 text-sm">@klaidpython</div>
              </div>
            </motion.a>

            <motion.a
              href="https://github.com/klaidcoder"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-purple-500/10 transition-all group"
              whileHover={{ x: 10 }}
            >
              <div className="text-3xl group-hover:scale-110 transition-transform">🐙</div>
              <div>
                <div className="text-white font-semibold">Исходный код</div>
                <div className="text-gray-400 text-sm">@klaidcoder</div>
              </div>
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Имя</label>
              <input
                type="text"
                name="name"
                placeholder="Кибер Самурай"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm mb-2 block">Telegram / Email</label>
              <input
                type="text"
                name="contact"
                placeholder="@username"
                value={formData.contact}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm mb-2 block">Ваш запрос</label>
              <textarea
                name="message"
                placeholder="Мне нужен бот, который..."
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.40,22.99 3.50612381,23.1 4.13399899,22.9429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.16346272 C3.34915502,0.9 2.40734225,1.00636533 1.77946707,1.4776575 C0.994623095,2.10604706 0.837654326,3.0486314 1.15159189,3.97788954 L3.03521743,10.4188826 C3.03521743,10.5759799 3.19218622,10.7330773 3.50612381,10.7330773 L16.6915026,11.5185642 C16.6915026,11.5185642 17.1624089,11.5185642 17.1624089,11.0472721 L17.1624089,12.0898565 C17.1624089,12.4744748 16.6915026,12.4744748 16.6915026,12.4744748 Z"/>
              </svg>
              Отправить заявку
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
