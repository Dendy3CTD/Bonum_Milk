# NeMilk — мониторинг температуры молока

Веб-приложение для контроля температуры молока во время транспортировки. Два интерфейса: водитель видит температуру в реального времени и прогноз, диспетчер наблюдает за маршрутом и общается с водителем через чат.

## Скриншоты

| Вход | Водитель |
|---|---|
| ![Вход](screenshots/01_login.png) | ![Водитель](screenshots/02_driver.png) |

| Диспетчер | Симулятор оборудования |
|---|---|
| ![Диспетчер](screenshots/03_dispatcher.png) | ![Симулятор](screenshots/04_sim.png) |

![О команде](screenshots/05_about.png)

Живой демо-стенд: https://nemilk.vercel.app

## Роли

- **Водитель** (`/driver`) — текущая температура груза, история за смену, прогноз погоды и рисков, чат с диспетчером
- **Диспетчер** (`/dispatcher`) — график температуры, статус доставки, чат с водителем

## Стек

- Next.js 16 / React 19
- Tailwind CSS 4
- TypeScript

## Запуск

```bash
npm install
npm run dev       # разработка на localhost:3000
npm run build     # production сборка
npm run start     # запуск production сборки
```

## Деплой

Проект задеплоен на Vercel: https://nemilk.vercel.app

Для обновления:
```bash
vercel --prod
```

## Deploy на Vercel (с нуля)

1. Push репозитория в GitHub
2. Зайди на vercel.com → **New Project** → импортируй репо
3. В разделе **Storage** → **Create** → **KV** (или Upstash Redis через Marketplace)
4. Скопируй сгенерированные переменные окружения в **Project Settings → Environment Variables**
5. Нажми **Deploy**
6. (Опционально) Добавь кастомный домен в **Settings → Domains**

> ⚠️ **Для production требуется Vercel KV или Upstash Redis вместо
> in-memory singleton** — иначе состояние (sim-state, команды) сбрасывается
> между холодными запусками serverless-функций. Это известное ограничение,
> исправляется отдельной задачей (замена `simRealtimeStore` и `commandStore`
> на KV-бэкенд).

## API для железа (STM32)

После деплоя Python-мост на Raspberry Pi может отправлять данные:

```bash
# Телеметрия от датчиков
curl -X POST https://your-domain.vercel.app/api/sim-state \
     -H "Content-Type: application/json" \
     -d '{"patch":{"temperatureNow":7.5,"seal1Broken":true},"source":"stm32"}'

# Проверка статуса подключения
curl https://your-domain.vercel.app/api/health

# Последняя команда для сервопривода (опрашивать каждые 500мс)
curl https://your-domain.vercel.app/api/commands
```
