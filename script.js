<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#FFF7F4" />
    <meta name="description" content="A romantic mobile-first microsite for a little piece of us." />
    <title>A Little Piece of Us ❤️</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Poppins:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div id="loading-screen" class="loading-screen" role="status" aria-live="polite" aria-label="Loading experience">
      <div class="loading-content">
        <p>Made with love,</p>
        <p>just for Denisha.</p>
        <div class="loading-heart">♡</div>
      </div>
    </div>

    <main class="app-shell" id="main-content" aria-label="A Little Piece of Us">
      <section id="pin-section" class="section active">
        <div class="glass-card pin-card">
          <div class="card-icon">❤️</div>
          <h1>Enter our secret PIN</h1>
          <p class="subtle">A little doorway to your favorite part of me.</p>
          <form id="pin-form" class="pin-form">
            <label class="sr-only" for="pin-input">PIN</label>
            <input id="pin-input" name="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="one-time-code" placeholder="1111" />
            <button type="submit">Open</button>
          </form>
          <p id="pin-message" class="message" aria-live="polite"></p>
        </div>
      </section>

      <section id="question-section" class="section">
        <div class="glass-card question-card">
          <div class="card-icon">💌</div>
          <h2>Where was our first date?</h2>
          <div class="option-grid">
            <button class="option-button" data-answer="wagamamas">Wagamamas</button>
            <button class="option-button" data-answer="pho">Pho</button>
            <button class="option-button" data-answer="wingstop">Wingstop</button>
            <button class="option-button" data-answer="lane7">Lane 7</button>
          </div>
          <p id="question-message" class="message" aria-live="polite"></p>
        </div>
      </section>

      <section id="puzzle-section" class="section">
        <div class="glass-card puzzle-card">
          <div class="card-icon">🧩</div>
          <h2>Put the memory back together</h2>
          <p class="subtle">Drag each piece into the right place.</p>
          <div id="puzzle-board" class="puzzle-board" aria-label="Image puzzle"></div>
          <p id="puzzle-message" class="message" aria-live="polite"></p>
          <div id="celebration-layer" class="celebration-layer" aria-hidden="true"></div>
        </div>
      </section>

      <section id="playlist-section" class="section">
        <div class="glass-card playlist-card">
          <div class="card-icon">🎧</div>
          <h2>Press play before you keep reading ❤️</h2>
          <div class="spotify-frame">
            <iframe
              src="https://open.spotify.com/embed/playlist/1FOK3xq0Cw4fNSBIaFNw91?utm_source=0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Romantic playlist"
            ></iframe>
          </div>
          <button id="playlist-continue" class="continue-button" type="button">I pressed play</button>
        </div>
      </section>

      <section id="letter-section" class="section">
        <div class="glass-card letter-card">
          <div class="card-icon">✉️</div>
          <h2>This is for you beautiful...</h2>
          <div id="letter-text" class="letter-text"></div>
          <span id="letter-cursor" class="typing-cursor">|</span>
        </div>
      </section>

      <section id="timer-section" class="section">
        <div class="glass-card timer-card">
          <div class="card-icon">⏳</div>
          <h2>Our relationship timer</h2>
          <div class="timer-grid">
            <div class="timer-item"><span id="years">00</span><label>Years</label></div>
            <div class="timer-item"><span id="months">00</span><label>Months</label></div>
            <div class="timer-item"><span id="days">00</span><label>Days</label></div>
            <div class="timer-item"><span id="hours">00</span><label>Hours</label></div>
            <div class="timer-item"><span id="minutes">00</span><label>Minutes</label></div>
            <div class="timer-item"><span id="seconds">00</span><label>Seconds</label></div>
          </div>
        </div>
      </section>

      <section id="final-section" class="section">
        <div class="glass-card final-card">
          <div class="card-icon">💗</div>
          <h2>Open my heart</h2>
          <button id="final-button" class="continue-button" type="button">Reveal what I feel</button>
          <div id="final-message" class="final-message" aria-live="polite">
            <p>I love you more than you could ever imagine.</p>
            <p>Thank you for choosing us everyday 🫀</p>
          </div>
        </div>
      </section>

      <section id="ending-section" class="section">
        <div class="ending-card">
          <h3>To be continued...</h3>
          <p>Every day we spend together adds another page to our story.</p>
        </div>
      </section>
    </main>

    <div id="petal-layer" class="petal-layer" aria-hidden="true"></div>
    <div id="floating-layer" class="floating-layer" aria-hidden="true"></div>
    <script src="script.js"></script>
  </body>
</html>
