export const STANDALONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SE7EN COFFEE — A Coffee House</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;700&family=Playfair+Display:ital,wght@0,600;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#top" class="brand-wordmark">SE<span>7</span>EN COFFEE</a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="#hot-drinks">Hot Drinks</a>
        <a href="#fast-food">Fast Food</a>
        <a href="#highlights">About</a>
      </nav>
      <button id="open-tray-btn" class="btn-gold" type="button">
        Order Tray (<span id="tray-count">0</span>)
      </button>
    </div>
  </header>

  <main id="top" class="page-shell">
    <!-- Hero Showcase -->
    <section class="hero container">
      <div class="hero-brand">
        <div class="logo-lockup">
          <svg class="logo-cup" viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <path d="M22 44c0 11 8 18 18 18s18-7 18-18H22z" fill="url(#goldGrad)" />
            <path d="M58 46h4a5 5 0 0 1 0 10h-5" stroke="#E5AA47" stroke-width="3.2" stroke-linecap="round" />
            <path d="M12 60c14 10 42 10 56-3" stroke="url(#goldGrad)" stroke-width="3" stroke-linecap="round" />
            <path d="M35 34c-3-6 4-10 1-16M45 34c-3-6 4-10 1-16" stroke="#F4C96E" stroke-width="2.6" stroke-linecap="round" />
            <defs>
              <linearGradient id="goldGrad" x1="12" y1="20" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FCE19A" />
                <stop offset="0.5" stop-color="#E4A946" />
                <stop offset="1" stop-color="#B06E1E" />
              </linearGradient>
            </defs>
          </svg>
          <div>
            <h1 class="hero-title">SE<span>7</span>EN</h1>
            <p class="hero-sub">COFFEE</p>
          </div>
        </div>
        <div class="house-divider">
          <span></span>
          <p>A COFFEE HOUSE</p>
          <span></span>
        </div>
        <p class="hero-tagline">
          Good Coffee... <span class="gold-script">Good Mood...</span>
        </p>
        <div class="hero-actions">
          <div class="segmented" role="group" aria-label="Language Display">
            <button class="seg-btn active" data-lang="bilingual" type="button">Bilingual (AM / EN)</button>
            <button class="seg-btn" data-lang="am" type="button">አማርኛ Only</button>
          </div>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="mug-glow"></div>
        <div class="mug-card">
          <p class="mug-badge">Freshly Pulled Daily</p>
          <p class="mug-quote">Single-origin Ethiopian Highland Arabica brewed at peak aroma.</p>
        </div>
      </div>
    </section>

    <!-- Hot Drinks Frame -->
    <section id="hot-drinks" class="container menu-section">
      <div class="menu-frame">
        <div class="menu-tab">
          <span class="tab-icon" aria-hidden="true">&#9749;</span>
          <h2>Hot Drinks</h2>
        </div>
        <div class="menu-grid">
          <ul id="hot-drinks-list" class="menu-list"></ul>
          <aside class="menu-feature">
            <p class="feature-script">Sip<br /><span>The<br />Difference</span></p>
            <p class="feature-note">Slow-roasted beans, hand-poured spiced qishir, and comforting peanut blends.</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- Fast Food Frame -->
    <section id="fast-food" class="container menu-section">
      <div class="menu-frame">
        <div class="menu-tab">
          <span class="tab-icon" aria-hidden="true">&#127869;</span>
          <h2>Fast Food</h2>
        </div>
        <div class="menu-grid">
          <ul id="fast-food-list" class="menu-list"></ul>
          <aside class="menu-feature">
            <p class="feature-script">Freshly<br /><span>Made<br />To Order</span></p>
            <p class="feature-note">Warm spiced egg firfir, toasted sandwiches, and Addis-style ertib wraps.</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- Gold Wave & Highlights -->
    <div class="gold-wave" aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
        <path d="M0,25 C360,95 960,-15 1440,55 L1440,90 L0,90 Z" fill="#0B0705" />
      </svg>
    </div>

    <section id="highlights" class="highlights">
      <div class="container highlights-grid">
        <div class="highlight-item">
          <h3>Great Taste</h3>
          <p>100% Ethiopian Highland Arabica</p>
        </div>
        <div class="highlight-item">
          <h3>Relaxing Atmosphere</h3>
          <p>Warm Seating &amp; Quiet Acoustics</p>
        </div>
        <div class="highlight-item">
          <h3>Always Fresh</h3>
          <p>Prepared to Order Every Morning</p>
        </div>
      </div>
      <div class="footer-signoff container">
        <span></span>
        <p>SE7EN COFFEE — YOUR PERFECT BREAK</p>
        <span></span>
      </div>
    </section>
  </main>

  <!-- Order Tray Drawer -->
  <aside id="tray-drawer" class="tray-drawer" aria-hidden="true">
    <div class="tray-header">
      <h2>Your Order Tray</h2>
      <button id="close-tray-btn" class="close-btn" type="button" aria-label="Close Order Tray">&times;</button>
    </div>
    <div id="tray-items" class="tray-items"></div>
    <div class="tray-footer">
      <div class="tray-total">
        <span>Total</span>
        <strong id="tray-total">0 ብር</strong>
      </div>
      <button id="confirm-order-btn" class="btn-gold full-width" type="button">Confirm Table Order</button>
      <p id="order-status" class="order-status" role="status"></p>
    </div>
  </aside>

  <script src="script.js"></script>
</body>
</html>`;

export const STANDALONE_CSS = `:root {
  --bg-obsidian: #0b0705;
  --surface-espresso: #150e0a;
  --gold-light: #f6d07d;
  --gold-mid: #e0a342;
  --gold-deep: #b06f1e;
  --text-ivory: #faf5ee;
  --text-muted: #c2b29f;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: radial-gradient(circle at 80% 10%, rgba(224, 163, 66, 0.14), transparent 45%), var(--bg-obsidian);
  color: var(--text-ivory);
  font-family: "Plus Jakarta Sans", "Noto Sans Ethiopic", sans-serif;
  line-height: 1.6;
}

.container {
  width: min(1160px, 92%);
  margin: 0 auto;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(11, 7, 5, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(224, 163, 66, 0.2);
}

.topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 0.9rem 0;
}

.brand-wordmark {
  font-weight: 800;
  font-size: 1.15rem;
  letter-spacing: 0.08em;
  color: var(--text-ivory);
  text-decoration: none;
  white-space: nowrap;
}

.brand-wordmark span {
  color: var(--gold-mid);
}

.nav-links {
  display: flex;
  gap: 1.75rem;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
}

.nav-links a:hover {
  color: var(--gold-light);
}

.btn-gold {
  background: linear-gradient(90deg, var(--gold-deep), var(--gold-mid), var(--gold-light));
  color: #160e08;
  border: none;
  border-radius: 0.55rem;
  padding: 0.55rem 1.1rem;
  font-weight: 700;
  font-size: 0.875rem;
  cursor: pointer;
  white-space: nowrap;
}

.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2.5rem;
  align-items: center;
  padding: 3.5rem 0 2.5rem;
}

.logo-lockup {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.logo-cup {
  width: 74px;
  height: 74px;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 3.8rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.04em;
}

.hero-title span {
  color: var(--gold-mid);
}

.hero-sub {
  color: var(--gold-mid);
  letter-spacing: 0.34em;
  font-weight: 700;
  font-size: 0.95rem;
  margin-top: 0.25rem;
}

.house-divider {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  max-width: 340px;
  margin: 1rem 0;
}

.house-divider span {
  flex: 1;
  height: 1px;
  background: rgba(224, 163, 66, 0.55);
}

.house-divider p {
  font-size: 0.78rem;
  letter-spacing: 0.26em;
  color: var(--text-muted);
}

.hero-tagline {
  font-family: "Playfair Display", serif;
  font-style: italic;
  font-size: clamp(1.5rem, 2.5vw, 2.1rem);
  margin-bottom: 1.5rem;
}

.gold-script {
  color: var(--gold-light);
  border-bottom: 2px solid var(--gold-mid);
}

.segmented {
  display: inline-flex;
  background: var(--surface-espresso);
  border: 1px solid rgba(224, 163, 66, 0.3);
  border-radius: 0.6rem;
  padding: 0.25rem;
  gap: 0.25rem;
}

.seg-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  padding: 0.45rem 0.9rem;
  border-radius: 0.4rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.seg-btn.active {
  background: var(--gold-mid);
  color: #160e08;
}

.hero-visual {
  background: linear-gradient(145deg, #1b110b, #100906);
  border: 1px solid rgba(224, 163, 66, 0.35);
  border-radius: 1.25rem;
  padding: 2rem;
  min-height: 220px;
  display: flex;
  align-items: flex-end;
}

.mug-badge {
  color: var(--gold-light);
  font-weight: 700;
  font-size: 0.85rem;
  margin-bottom: 0.35rem;
}

.mug-quote {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.menu-section {
  padding: 1.75rem 0;
}

.menu-frame {
  position: relative;
  background: var(--surface-espresso);
  border: 1px solid rgba(224, 163, 66, 0.5);
  border-radius: 1.25rem;
  padding: 2.75rem 2rem 2rem;
}

.menu-tab {
  position: absolute;
  top: -1.35rem;
  left: 1.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: linear-gradient(90deg, var(--gold-deep), var(--gold-mid), var(--gold-light));
  color: #160e08;
  padding: 0.4rem 1.5rem 0.4rem 0.6rem;
  border-radius: 999px;
  font-weight: 800;
}

.tab-icon {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: #140c08;
  color: var(--gold-light);
  display: grid;
  place-items: center;
  font-size: 1rem;
}

.menu-grid {
  display: grid;
  grid-template-columns: 1.45fr 0.75fr;
  gap: 2.25rem;
  align-items: center;
}

.menu-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.menu-row {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.item-title {
  font-weight: 600;
  font-size: 1.05rem;
}

.item-sub {
  display: block;
  font-size: 0.82rem;
  color: var(--text-muted);
}

.dots {
  flex: 1;
  border-bottom: 2px dotted rgba(224, 163, 66, 0.45);
  min-width: 24px;
}

.item-price {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  color: var(--gold-light);
  white-space: nowrap;
}

.add-btn {
  background: rgba(224, 163, 66, 0.14);
  border: 1px solid rgba(224, 163, 66, 0.4);
  color: var(--gold-light);
  width: 32px;
  height: 32px;
  border-radius: 0.45rem;
  font-weight: 700;
  cursor: pointer;
}

.add-btn:hover {
  background: var(--gold-mid);
  color: #160e08;
}

.menu-feature {
  text-align: center;
  padding: 1.5rem;
  border-left: 1px solid rgba(224, 163, 66, 0.2);
}

.feature-script {
  font-family: "Playfair Display", serif;
  font-style: italic;
  font-size: 2rem;
  line-height: 1.15;
  margin-bottom: 0.75rem;
}

.feature-script span {
  color: var(--gold-light);
}

.feature-note {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.gold-wave {
  background: linear-gradient(90deg, var(--gold-deep), var(--gold-light), var(--gold-deep));
  height: 70px;
  margin-top: 2rem;
}

.gold-wave svg {
  width: 100%;
  height: 100%;
  display: block;
}

.highlights {
  padding: 2.5rem 0 3.5rem;
  text-align: center;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.highlight-item h3 {
  font-size: 1rem;
  color: var(--gold-light);
  margin-bottom: 0.25rem;
}

.highlight-item p {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.footer-signoff {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.footer-signoff span {
  flex: 1;
  height: 1px;
  background: rgba(224, 163, 66, 0.35);
}

.footer-signoff p {
  font-size: 0.8rem;
  letter-spacing: 0.22em;
  color: var(--gold-mid);
  white-space: nowrap;
}

.tray-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: min(380px, 100%);
  height: 100vh;
  background: #120b07;
  border-left: 1px solid rgba(224, 163, 66, 0.35);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.2s ease;
  z-index: 50;
}

.tray-drawer.open {
  transform: translateX(0);
}

.tray-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(224, 163, 66, 0.2);
}

.close-btn {
  background: none;
  border: none;
  color: var(--text-ivory);
  font-size: 1.75rem;
  cursor: pointer;
}

.tray-items {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.tray-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.6rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.tray-total {
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.full-width {
  width: 100%;
}

.order-status {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  color: var(--gold-light);
  text-align: center;
}

@media (max-width: 820px) {
  .hero,
  .menu-grid,
  .highlights-grid {
    grid-template-columns: 1fr;
  }
  .menu-feature {
    border-left: none;
    border-top: 1px solid rgba(224, 163, 66, 0.2);
  }
  .nav-links {
    display: none;
  }
}`;

export const STANDALONE_JS = `const MENU = [
  { id: "hd-tea", category: "hot-drinks", am: "ሻይ", en: "Spiced Black Tea", price: 25 },
  { id: "hd-qishir", category: "hot-drinks", am: "ቀሽር", en: "Qishir Ginger Brew", price: 40 },
  { id: "hd-buna", category: "hot-drinks", am: "ቡና", en: "Ethiopian Buna", price: 40 },
  { id: "hd-espresso", category: "hot-drinks", am: "እስፕሬሶ", en: "Espresso", price: 40 },
  { id: "hd-lewz", category: "hot-drinks", am: "ለውዝ", en: "Roasted Peanut Brew", price: 70 },
  { id: "hd-lewz-buna", category: "hot-drinks", am: "ለውዝ በቡና", en: "Peanut Coffee Blend", price: 100 },
  { id: "hd-water-half", category: "hot-drinks", am: "ውሃ 1/2", en: "Mineral Water (0.5L)", price: 40 },
  { id: "hd-water-2l", category: "hot-drinks", am: "ውሃ 2l", en: "Mineral Water (2L)", price: 70 },
  { id: "ff-egg-sandwich", category: "fast-food", am: "እንቁላል ሳንዱች", en: "Egg Sandwich", price: 150 },
  { id: "ff-egg-firfir", category: "fast-food", am: "እንቁላል ፍርፍር", en: "Egg Firfir", price: 200 },
  { id: "ff-ertib-dabo", category: "fast-food", am: "እርጥብ በዳቦ", en: "Ertib in Bread", price: 100 },
  { id: "ff-ertib-kita", category: "fast-food", am: "እርጥብ በቂጣ", en: "Ertib in Kita", price: 120 },
  { id: "ff-ertib-egg-kita", category: "fast-food", am: "እርጥብ በእንቁላል በቂጣ", en: "Ertib with Egg in Kita", price: 170 },
  { id: "ff-special-ertib", category: "fast-food", am: "እስፔሻል እርጥብ", en: "Special Ertib", price: 250 }
];

let langMode = "bilingual";
const cart = new Map();

function renderMenu() {
  const hotList = document.getElementById("hot-drinks-list");
  const fastList = document.getElementById("fast-food-list");
  hotList.innerHTML = "";
  fastList.innerHTML = "";

  MENU.forEach((item) => {
    const li = document.createElement("li");
    li.className = "menu-row";
    li.innerHTML = \`
      <div>
        <span class="item-title">\${item.am}</span>
        \${langMode === "bilingual" ? \`<span class="item-sub">\${item.en}</span>\` : ""}
      </div>
      <span class="dots" aria-hidden="true"></span>
      <span class="item-price">\${item.price} ብር</span>
      <button class="add-btn" type="button" aria-label="Add \${item.en}">+</button>
    \`;
    li.querySelector(".add-btn").addEventListener("click", () => addToCart(item.id));
    (item.category === "hot-drinks" ? hotList : fastList).appendChild(li);
  });
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
}

function renderCart() {
  const trayItems = document.getElementById("tray-items");
  const trayCount = document.getElementById("tray-count");
  const trayTotal = document.getElementById("tray-total");

  let count = 0;
  let total = 0;
  trayItems.innerHTML = "";

  cart.forEach((qty, id) => {
    const item = MENU.find((m) => m.id === id);
    if (!item) return;
    count += qty;
    total += item.price * qty;

    const row = document.createElement("div");
    row.className = "tray-row";
    row.innerHTML = \`
      <div>
        <strong>\${item.am}</strong>
        <div class="item-sub">\${qty} &times; \${item.price} ብር</div>
      </div>
      <button class="add-btn" type="button" aria-label="Remove one \${item.en}">-</button>
    \`;
    row.querySelector("button").addEventListener("click", () => {
      if (qty <= 1) cart.delete(id);
      else cart.set(id, qty - 1);
      renderCart();
    });
    trayItems.appendChild(row);
  });

  if (count === 0) {
    trayItems.innerHTML = '<p class="item-sub">Your order tray is empty. Select items from the menu.</p>';
  }

  trayCount.textContent = String(count);
  trayTotal.textContent = \`\${total} ብር\`;
}

document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    langMode = btn.dataset.lang;
    renderMenu();
  });
});

const drawer = document.getElementById("tray-drawer");
document.getElementById("open-tray-btn").addEventListener("click", () => drawer.classList.add("open"));
document.getElementById("close-tray-btn").addEventListener("click", () => drawer.classList.remove("open"));
document.getElementById("confirm-order-btn").addEventListener("click", () => {
  if (cart.size === 0) return;
  document.getElementById("order-status").textContent = "Order confirmed — preparing at the SE7EN COFFEE bar.";
  cart.clear();
  renderCart();
});

renderMenu();
renderCart();`;
