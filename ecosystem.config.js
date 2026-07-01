module.exports = {
  apps: [
    {
      name: "nemilk",
      script: "node_modules/.bin/next",
      args: "start -p 3002",
      instances: 1,        // один процесс — globalThis работает стабильно
      exec_mode: "fork",
      restart_delay: 1000,
      max_restarts: 10,
      env: {
        NODE_ENV: "production",
        PORT: 3002,
      },
    },
  ],
};
