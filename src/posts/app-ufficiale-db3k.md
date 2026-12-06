---
title: "L'App Ufficiale DB3K ver 2.0 è Disponibile"
pubDate: 2026-11-28T10:00:00Z
description: "Scarica l'app ufficiale di ASD DRIZ Bikers 3000 per leggere il blog dal tuo telefono con WebView a tutto schermo, pull-to-refresh e link esterni nel browser."
tags: ["app", "android", "novità", "download"]
---

## 📱 L'App Ufficiale DB3K ver 2.0 è Disponibile

Da oggi puoi portare il blog di **ASD DRIZ Bikers 3000** sempre con te sul tuo telefono Android.

Abbiamo rilasciato l'app ufficiale **DB3K Blog ver 2.0**: una WebView intelligente a tutto schermo che ti permette di leggere gli articoli, guardare le foto e guardare i video del blog con un'esperienza ottimizzata per il telefono.

## ✨ Caratteristiche

- 🌐 **WebView a tutto schermo** con rispetto delle aree di sistema (status bar, notch, tasti di navigazione)
- 📱 **Design responsive mobile** automatico, niente zoom accidentali
- 🔄 **Pull-to-refresh** per ricaricare la pagina con un gesto
- ↩️ **Tasto Indietro** per tornare alla pagina precedente dell'app
- 🔗 **Link interni** aperti nell'app, **link esterni** (social, YouTube, siti terzi) nel browser esterno
- 📴 **Schermata offline** con pulsante "Riprova" quando non c'è connessione
- ⚡ **Caricamento rapido** con barra di progresso in alto

## 📺 Guida all'installazione (animata)

<div class="install-card">
  <div class="install-card-title">Come installare l'app</div>
  <div class="phone-frame">
    <div class="phone-screen">
      <div class="phone-status"></div>
      <div class="phone-content" id="phone-content">
        <!-- Fase 1 -->
        <div class="phone-slide slide-1 active">
          <div class="slide-icon">🌐</div>
          <div class="slide-text">Vai su<br><strong>db3k-blog.pages.dev</strong></div>
        </div>
        <!-- Fase 2 -->
        <div class="phone-slide slide-2">
          <div class="slide-icon">📲</div>
          <div class="slide-text">Tocca<br><strong>Scarica APK</strong></div>
        </div>
        <!-- Fase 3 -->
        <div class="phone-slide slide-3">
          <div class="slide-icon">⚠️</div>
          <div class="slide-text">Consenti<br><strong>fonti sconosciute</strong></div>
        </div>
        <!-- Fase 4 -->
        <div class="phone-slide slide-4">
          <div class="slide-icon">⬇️</div>
          <div class="slide-text">Tocca<br><strong>Installa</strong></div>
        </div>
        <!-- Fase 5 -->
        <div class="phone-slide slide-5">
          <div class="slide-icon">✅</div>
          <div class="slide-text">App<br><strong>aperta!</strong></div>
        </div>
      </div>
      <div class="phone-nav">
        <div class="nav-dot active"></div>
        <div class="nav-dot"></div>
        <div class="nav-dot"></div>
        <div class="nav-dot"></div>
        <div class="nav-dot"></div>
      </div>
    </div>
  </div>
  <p style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;">Tocca o aspetta l'animazione per vedere tutte le fasi</p>
</div>

<style>
  .install-card {
    border: 2px solid #c60c2d;
    border-radius: 16px;
    background: #1a1a1a;
    padding: 1.5rem;
    margin: 2rem 0;
    box-shadow: 0 8px 24px rgba(198, 12, 45, 0.2);
  }
  .install-card-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #c60c2d;
    margin-bottom: 1rem;
    text-align: center;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .phone-frame {
    display: inline-block;
    width: 200px;
    height: 400px;
    background: #000;
    border-radius: 30px;
    padding: 12px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.6);
    position: relative;
  }
  .phone-frame::before {
    content: "";
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 12px;
    background: #333;
    border-radius: 6px;
  }
  .phone-screen {
    width: 100%;
    height: 100%;
    background: #000;
    border-radius: 20px;
    overflow: hidden;
    position: relative;
  }
  .phone-status {
    height: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px;
    font-size: 10px;
    color: #888;
    font-family: monospace;
  }
  .phone-content {
    height: calc(100% - 20px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-family: Arial, sans-serif;
    color: #fff;
  }
  .phone-slide {
    display: none;
    text-align: center;
    animation: slideIn 0.6s ease-in-out;
  }
  .phone-slide.active {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .slide-icon {
    font-size: 48px;
    margin-bottom: 1rem;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  }
  .slide-text {
    font-size: 14px;
    line-height: 1.4;
    font-weight: 500;
  }
  .slide-text strong {
    color: #c60c2d;
  }
  .phone-nav {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 8px;
  }
  .nav-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #444;
  }
  .nav-dot.active {
    background: #c60c2d;
  }
</style>

<script>
  const slides = document.querySelectorAll('.phone-slide');
  const dots = document.querySelectorAll('.nav-dot');
  let current = 0;
  
  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }
  
  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }
  
  // Cambia slide ogni 3 secondi
  setInterval(nextSlide, 3000);
  
  // Tocca per avanzare
  document.querySelector('.phone-screen').addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });
</script>

## 📥 Come scaricare e installare

1. Vai sulla [pagina di download ufficiale](/download/)
2. Tocca il tasto **Scarica APK ver 2.0**
3. Se il telefono chiede di abilitare l'installazione da fonti sconosciute, vai su **Impostazioni → App → Autorizzazioni speciali → Installa app sconosciute** e attivalo per il tuo browser
4. Tocca il file scaricato e poi **Installa**

L'app è firmata da **DB3K Blog** (certificato proprietario valido fino al 2054).

<div style="text-align: center; margin: 2rem 0;">
  <a href="/download/" style="display: inline-block; background: #c60c2d; color: white; padding: 1rem 2rem; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 12px rgba(198, 12, 45, 0.4);">
    📲 Scarica l'App DB3K ver 2.0
  </a>
</div>

## 📲 Oppure inquadra il QR Code

<div style="text-align: center; margin: 2rem 0;">
  <img src="/downloads/qr-download.png" alt="QR Code download app DB3K ver 2.0" style="width: 200px; height: 200px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);" />
  <p style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;">Inquadra con la fotocamera per scaricare direttamente</p>
</div>

---

Buona lettura dal tuo telefono, e sempre in sella! 🚴‍♂️

**DB3K Crew — ASD DRIZ Bikers 3000, Catania**
