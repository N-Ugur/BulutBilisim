// React JSX ve Fast Refresh desteği sağlayan Vite eklentisi
import react from '@vitejs/plugin-react'
// Vite yapılandırmasını tip güvenli şekilde tanımlamak için yardımcı fonksiyon
import { defineConfig } from 'vite'

// Vite yapılandırma ayarları (https://vite.dev/config/)
export default defineConfig({
  // Projede kullanılacak eklentiler listesi
  plugins: [react()],
})
