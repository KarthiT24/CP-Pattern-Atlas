import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const isNetlify = process.env.NETLIFY === 'true'
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true'

export default defineConfig({
  base: isNetlify ? '/' : isGitHubActions ? '/CP-Pattern-Atlas/' : './',
  plugins: [react()],
})
