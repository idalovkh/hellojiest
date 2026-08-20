# Деплой hellojiest на VPS

Деплой: GitHub Actions → SSH/rsync → PM2.

## Что нужно на сервере

1. Nginx vhost для `hellojiest.com` и `www.hellojiest.com`
2. PM2 процесс `hello-api` (:3003) — отдельно от `bonjour-api` (:3002)
3. Telegram-секреты в GitHub Environment `production`

## GitHub Secrets

Общие (можно те же, что у других проектов на VPS):

- `PROD_SSH_PRIVATE_KEY`
- `PROD_SERVER_HOST`
- `PROD_SERVER_USER`

В environment **production**:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `TELEGRAM_PROXY_URL` (если Telegram API недоступен напрямую)
- `DEBUG_LEAD` (опционально)

## Nginx (пример)

См. `docs/nginx/hellojiest.conf.example`.

Ключевое: `/api/` проксируется на `127.0.0.1:3003` (не на `3001` desharschool и не на `3002` bonjourjiest).

## Локальная разработка

```bash
npm run dev:full   # API на :3003 + Vite
npm run dev        # только фронт, /api → hellojiest.com (или VITE_API_ORIGIN)
```

## Vercel

Репозиторий не рассчитан на Vercel как основной прод. Отключите автодеплой Vercel, чтобы два бэкенда не мешали друг другу.
