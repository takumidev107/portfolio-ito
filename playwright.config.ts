import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 20_000 },
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    launchOptions: {
      executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
      args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
    viewport: { width: 1440, height: 1050 },
  },
  webServer: [
    { command: 'npm.cmd run dev -- --port 5173', url: 'http://localhost:5173', reuseExistingServer: true },
    { command: 'node server.mjs 8080', url: 'http://localhost:8080', reuseExistingServer: true },
    { command: 'npm.cmd run preview -- --port 4173 --strictPort', url: 'http://localhost:4173', reuseExistingServer: true },
  ],
});
