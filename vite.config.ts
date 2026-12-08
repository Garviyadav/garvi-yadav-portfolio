import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Appends short SHA-256 content hashes to unhashed public assets referenced in
 * index.html (favicon and Open Graph/Twitter preview images) so browsers and
 * social crawlers automatically receive fresh versions after updates.
 */
function staticAssetVersioningPlugin(): Plugin {
  const publicDir = path.resolve(process.cwd(), 'public')

  const getAssetHash = (relativePublicPath: string): string => {
    const filePath = path.join(publicDir, relativePublicPath)
    if (!fs.existsSync(filePath)) return 'dev'
    const fileBuffer = fs.readFileSync(filePath)
    return createHash('sha256').update(fileBuffer).digest('hex').slice(0, 8)
  }

  return {
    name: 'static-asset-versioning',
    transformIndexHtml(html) {
      const faviconHash = getAssetHash('favicon.svg')
      const ogImageHash = getAssetHash(path.join('images', 'garvi-about.jpg'))
      return html
        .replace(/href="\/favicon\.svg"/g, `href="/favicon.svg?v=${faviconHash}"`)
        .replace(/\/images\/garvi-about\.jpg(?=["'])/g, `/images/garvi-about.jpg?v=${ogImageHash}`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticAssetVersioningPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion')) return 'motion-vendor'
          if (id.includes('node_modules/lucide-react')) return 'icons-vendor'
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/')
          ) {
            return 'react-vendor'
          }
        },
      },
    },
  },
})
