// Geliştirme sırasında olası React hatalarını yakalamak için StrictMode bileşeni
import { StrictMode } from 'react'
// React 18+ kök (root) oluşturma ve DOM'a bağlama API'si
import { createRoot } from 'react-dom/client'
// Tüm uygulama için geçerli temel stiller ve tema CSS değişkenleri
import './index.css'
// Ana uygulama bileşeni
import App from './App.jsx'

// index.html içindeki #root elemanını bulup React uygulamasını başlatır
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
