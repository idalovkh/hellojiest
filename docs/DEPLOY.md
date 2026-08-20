# Деплой hellojiest на VPS

Деплой: GitHub Actions → SSH/rsync (только статика). API — общий `bonjour-api` (:3002).

## Что нужно на сервере

1. Nginx vhost для `hellojiest.com` и `www.hellojiest.com`
2. Работающий PM2 процесс `bonjour-api` (:3002) из проекта Bonjour
3. SSH-секреты в GitHub Environment `production`

## GitHub Secrets

- `PROD_SSH_PRIVATE_KEY`
- `PROD_SERVER_HOST`
- `PROD_SERVER_USER`

Telegram-секреты для Hello не нужны: заявки идут в уже запущенный `bonjour-api` с `landing: "EN"`.

## Nginx (пример)

См. `docs/nginx/hellojiest.conf.example`.

Ключевое: `/api/` проксируется на `127.0.0.1:3002` (`bonjour-api`).

## Локальная разработка

```bash
npm run dev        # фронт, /api → https://bonjourjiest.com (или VITE_API_ORIGIN)
npm run dev:full   # локальный API только для отладки handler'а
```

## Vercel

Репозиторий не рассчитан на Vercel как основной прод.
