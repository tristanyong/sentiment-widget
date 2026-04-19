import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:5173'
  },
  // Spins up Vite dev server before running E2E tests
  webServer: {
    command: 'cd frontend && npm run dev',
    port: 5173,
    reuseExistingServer: true
  }
})
