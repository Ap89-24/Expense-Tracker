import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

// Copy generated mobile view mockup image into React assets folder on dev reload
try {
  const src = 'C:\\Users\\aman0\\.gemini\\antigravity-ide\\brain\\e09183fa-7cc2-4770-8778-ef1f28d03c4b\\mobile_view_mockup_1787951675398.png';
  const destDir = path.resolve('src/assets/images');
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(destDir, 'mobile-preview.png'));
    console.log('--- Mockup mobile image successfully copied to assets ---');
  } else {
    console.error('--- Source mockup file not found at:', src);
  }
} catch (err) {
  console.error('--- Failed to copy mockup image:', err);
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(), 
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
