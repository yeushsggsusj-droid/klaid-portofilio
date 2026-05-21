# Premium Portfolio Landing Page

Современный premium landing page для разработчика услуг в стиле cyberpunk + glassmorphism.

## 🚀 Быстрый старт

### Требования
- Node.js 18+
- npm или yarn

### Установка

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка для продакшена
npm build

# Запуск продакшена
npm start
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 📁 Структура проекта

```
src/
├── app/
│   ├── layout.tsx          # Root layout с мета-тегами
│   └── page.tsx            # Главная страница
├── components/
│   ├── Navigation.tsx      # Навигационное меню
│   ├── Footer.tsx          # Подвал сайта
│   └── sections/
│       ├── Hero.tsx        # Hero секция
│       ├── Services.tsx    # Услуги
│       ├── Portfolio.tsx   # Проекты
│       ├── Stack.tsx       # Технологии
│       └── CTA.tsx         # Call-to-action блок
├── globals.css             # Глобальные стили
└── styles/                 # Дополнительные стили
```

## 🎨 Дизайн

- **Dark Minimal**: Черный фон с минималистичным дизайном
- **Cyberpunk + Glassmorphism**: Неоновое свечение и стеклянные карточки
- **Animations**: Плавные анимации с помощью Framer Motion
- **Responsive**: Полностью адаптивный дизайн для всех устройств

## 🎯 Секции

1. **Hero** - Главный блок с заголовком и CTA кнопками
2. **Services** - Карточки с описанием услуг
3. **Portfolio** - Сетка проектов с описаниями
4. **Stack** - Технологии и инструменты
5. **CTA** - Блок для контакта в Telegram
6. **Footer** - Социальные ссылки и копирайт

## 🛠 Технологии

- **Next.js 14** - React фреймворк для продакшена
- **React 18** - Библиотека для UI
- **TypeScript** - Статическая типизация
- **TailwindCSS** - Утилитарный CSS фреймворк
- **Framer Motion** - Библиотека для анимаций
- **PostCSS** - Инструмент для обработки CSS

## 🎨 Цветовая палитра

- Background: `#0a0a0a`
- Dark Gray: `#1a1a1a` - `#3a3a3a`
- Purple Neon: `#c084fc`
- Blue Neon: `#0ea5e9`
- Pink Neon: `#ec4899`
- Cyan Neon: `#06b6d4`

## 📝 Кастомизация

### Замена ссылок на Telegram
Найдите все вхождения `https://t.me/YourTelegramHandle` и замените на ваш настоящий Telegram аккаунт.

### Добавление проектов
Отредактируйте массив `projects` в файле `src/components/sections/Portfolio.tsx`.

### Изменение услуг
Отредактируйте массив `services` в файле `src/components/sections/Services.tsx`.

### Смена цветов
Отредактируйте `tailwind.config.js` для изменения цветовой палитры.

## 🚀 Deploy

### На Vercel (рекомендуется)
```bash
npm install -g vercel
vercel
```

### На другие хостинги
```bash
npm run build
# Затем загрузите папку .next и public
```

## 📱 Мобильная оптимизация

Сайт полностью оптимизирован для мобильных устройств:
- Адаптивный дизайн
- Touch-friendly кнопки
- Оптимизированные анимации
- Быстрая загрузка

## ✨ Особенности

- ✅ SEO Optimized
- ✅ Smooth Scrolling
- ✅ Dark Mode
- ✅ Glassmorphism
- ✅ Neon Effects
- ✅ Responsive Design
- ✅ Fast Loading
- ✅ Modern Typography
- ✅ Framer Motion Animations
- ✅ Component-based Architecture

## 📄 Лицензия

MIT

## 👨‍💻 Автор

Premium Portfolio Template
