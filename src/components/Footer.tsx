'use client';

import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-purple-500/20 py-12 px-4 bg-black/50">
      <div className="max-w-6xl mx-auto">
        {/* Social links */}
        <div className="flex justify-center gap-6 mb-8">
          <motion.a
            href="https://t.me/klaidpython"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-purple-400 hover:text-purple-300 transition-colors"
            whileHover={{ scale: 1.2 }}
          >
            📱
          </motion.a>
          <motion.a
            href="https://github.com/klaidcoder"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-purple-400 hover:text-purple-300 transition-colors"
            whileHover={{ scale: 1.2 }}
          >
            🐙
          </motion.a>
        </div>

        {/* Copyright */}
        <motion.div
          className="text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>© {currentYear} KLAID. Все права защищены.</p>
        </motion.div>
      </div>
    </footer>
  );
}
