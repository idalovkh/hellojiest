/** PM2 config for Hello API. Run: pm2 start ecosystem.config.cjs */
module.exports = {
  apps: [
    {
      name: "hello-api",
      script: "npx",
      args: ["tsx", "scripts/serve-api.ts"],
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
        API_PORT: "3003",
      },
      autorestart: true,
      max_restarts: 10,
    },
  ],
};
