# DiveSea — NFT Slider

Адаптивная веб-страница с NFT-слайдером. Данные загружаются из публичного API [CoinGecko](https://www.coingecko.com/en/api) (`/api/v3/nfts/list`), изображения, ставки и таймеры генерируются на клиенте.

---

## Стек технологий

Фреймворк - React 18 
Сборщик - Vite 5 
Стейт-менеджмент - Redux Toolkit 
Стили - SCSS (BEM) 
Анимации - Framer Motion 
HTTP-клиент - Axios 
Контейнеризация - Docker (nginx)

---

## Функциональность

NFT-слайдер - бесконечная карусель с навигацией стрелками и свайпом (drag)
Адаптивная вёрстка - Desktop (4 карточки), Tablet (2), Mobile (1 с blur на соседних)
Масштабирование - до 1920px адаптивные отступы, выше 1920px контент масштабируется через `transform: scale()`
Sticky-хедер - фиксируется при скролле
Мобильное меню - полноэкранное меню с анимацией, блокировкой скролла
Таймер обратного отсчёта - на каждой NFT-карточке
Кэширование API - данные сохраняются в `localStorage` (TTL 5 мин), при недоступности API используется кэш или fallback-данные
Анимация загрузки - fade-in контента и slide-in хедера при первом рендере

---

## Запуск проекта

### Локально

Требования: Node.js ≥ 18

```bash
# Клонировать репозиторий
git clone https://github.com/RomanTJM/funtech-test.git
cd funtech-test

# Установить зависимости
npm install

# Запустить dev-сервер
npm run dev
```

Приложение будет доступно по адресу: http://localhost:5173

### Production-сборка

```bash
npm run build
npm run preview
```

### Docker

```bash
# Собрать образ
docker build -t funtech-test .

# Запустить контейнер
docker run -p 8080:80 funtech-test
```

Приложение будет доступно по адресу: http://localhost:8080

---

## API

Используется публичный API CoinGecko:

Endpoint: `GET /api/v3/nfts/list`
Что берётся из API: `id`, `name`
Что генерируется на клиенте: изображение, текущая ставка (ETH), дата окончания (таймер)

В dev-режиме запросы проксируются через Vite (`/api/coingecko → api.coingecko.com`) для обхода CORS.

В production (Docker) проксирование настроено через nginx.

---

## Оценка времени

Настройка проекта (Vite, Redux, SCSS) - 0.5 
Вёрстка по макету (Header, Footer, NFT Card) - 2 
Интеграция API + кэширование - 1 
Бесконечный слайдер + drag/swipe - 2.5 
Адаптивная вёрстка (Desktop, Tablet, Mobile) - 1.5 
Анимации (Framer Motion) - 1 
Рефакторинг и код-ревью - 0.5 
Dockerfile + документация - 0.5 
Итого ~9.5 часов

Предполагаемая дата сдачи: 11 февраля 2026 г.
