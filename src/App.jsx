// Bileşen içi durum (state) yönetimi için React hook'u
import { useState } from 'react'
// App bileşenine özel stil dosyası
import './App.css'

/**
 * Bulut Bilişim Demo uygulamasının ana sayfa bileşeni.
 * Varsayılan olarak açık tema ile açılır; ileride eklenecek koyu tema
 * geçişi için durum bilgisi ve etkileşim butonu sunar.
 */
function App() {
  // Butona tıklandığında ekranda gösterilecek bilgilendirme metni
  const [infoMessage, setInfoMessage] = useState('')
  // Kullanıcının butona kaç kez tıkladığını takip eden sayaç
  const [clickCount, setClickCount] = useState(0)

  /**
   * Durum kontrol butonuna tıklandığında çalışır.
   * Hem ekrana bilgi mesajı yazar hem de tarayıcı konsoluna kayıt düşer.
   */
  const handleActionClick = () => {
    const nextCount = clickCount + 1
    const message =
      'Açık tema şu an varsayılan olarak aktif. Koyu tema geçişi bir sonraki adımda eklenecek.'

    // Sayaç ve ekranda gösterilen mesaj durumunu güncelle
    setClickCount(nextCount)
    setInfoMessage(`${message} (Tıklama: ${nextCount})`)

    // Geliştirici konsoluna (DevTools Console) bilgi çıktısı yazdır
    console.log(`[Bulut Bilişim Demo] Butona basıldı (#${nextCount}): ${message}`)
  }

  return (
    /* Sayfayı ortalayan ana kapsayıcı */
    <main className="page">
      {/* Merkezi içerik kartı */}
      <section className="card" aria-labelledby="demo-title">
        {/* Uygulama ana başlığı */}
        <h1 id="demo-title" className="title">
          Bulut Bilişim Demo - Vercel &amp; Netlify
        </h1>

        {/* Mevcut aktif temayı gösteren durum etiketi (rozet) */}
        <div className="status-badge" role="status">
          {/* Görsel durum göstergesi noktası */}
          <span className="status-dot" aria-hidden="true" />
          <span>Açık Tema Aktif</span>
        </div>

        {/* İleride koyu tema geçişine dönüştürülecek etkileşim butonu */}
        <button
          type="button"
          className="action-button"
          onClick={handleActionClick}
        >
          Tema Durumunu Kontrol Et
        </button>

        {/* Butona tıklandıktan sonra ekranda beliren bilgilendirme alanı */}
        {infoMessage && (
          <p className="info-message" aria-live="polite">
            {infoMessage}
          </p>
        )}
      </section>
    </main>
  )
}

export default App
