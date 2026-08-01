const html = `<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nord Muse Cosmetics</title>
    <meta
      name="description"
      content="Скандинавская косметика в теплых бежевых оттенках: уход, минимализм и чистые формулы."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <div class="page-shell">
      <header class="site-header">
        <a class="brand" href="#top">
          <span class="brand-mark">NM</span>
          <span class="brand-text">Nord Muse</span>
        </a>

        <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Открыть меню">
          <span></span>
          <span></span>
        </button>

        <nav class="site-nav">
          <a href="#catalog">Каталог</a>
          <a href="#philosophy">Философия</a>
          <a href="#ritual">Ритуал</a>
          <a href="#contacts">Контакты</a>
        </nav>
      </header>

      <main id="top">
        <section class="hero">
          <div class="hero-copy reveal">
            <p class="eyebrow">Scandi beauty essentials</p>
            <h1>Косметика, которая звучит тише, чем интерьер, и работает сильнее ожиданий.</h1>
            <p class="hero-text">
              Чистые формулы, мягкие текстуры и спокойная эстетика северного дома в теплой
              бежевой палитре.
            </p>
            <div class="hero-actions">
              <a class="button button-primary" href="#catalog">Смотреть коллекцию</a>
              <a class="button button-secondary" href="#philosophy">Узнать о бренде</a>
            </div>
          </div>

          <div class="hero-visual reveal">
            <div class="hero-card hero-card-main">
              <span class="card-label">01 / Skin Veil</span>
              <h2>Тон-сыворотка с эффектом живой кожи</h2>
              <p>Невесомое покрытие, овсяные керамиды и сатиновый финиш без ощущения маски.</p>
            </div>
            <div class="hero-card hero-card-accent">
              <span class="card-label">Natural balance</span>
              <p>97% ингредиентов натурального происхождения и упаковка в перерабатываемом пластике.</p>
            </div>
          </div>
        </section>

        <section class="benefits reveal">
          <article>
            <span>01</span>
            <h3>Минималистичный уход</h3>
            <p>Лаконичные формулы без перегруза активами для ежедневного комфорта кожи.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Тактильные текстуры</h3>
            <p>Кремовые румяна, шелковые масла и бальзамы, которые приятно наносить руками.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Теплая нейтральная палитра</h3>
            <p>Бежевые, песочные и молочные оттенки, вдохновленные северным светом и льном.</p>
          </article>
        </section>

        <section class="catalog" id="catalog">
          <div class="section-heading reveal">
            <p class="eyebrow">Selected products</p>
            <h2>Коллекция для спокойного ежедневного ритуала</h2>
          </div>

          <div class="product-grid">
            <article class="product-card reveal">
              <div class="product-art product-art-one"></div>
              <h3>Cloud Cleanser</h3>
              <p>Мягкий крем-гель с хлопковым экстрактом.</p>
              <span>2 490 ₽</span>
            </article>
            <article class="product-card reveal">
              <div class="product-art product-art-two"></div>
              <h3>Nude Tint Serum</h3>
              <p>Тональная сыворотка в универсальном бежевом оттенке.</p>
              <span>3 190 ₽</span>
            </article>
            <article class="product-card reveal">
              <div class="product-art product-art-three"></div>
              <h3>Soft Sand Blush</h3>
              <p>Кремовые румяна с матовым бархатным финишем.</p>
              <span>2 150 ₽</span>
            </article>
          </div>
        </section>

        <section class="philosophy" id="philosophy">
          <div class="philosophy-image reveal">
            <div class="image-blob"></div>
          </div>
          <div class="philosophy-copy reveal">
            <p class="eyebrow">Our philosophy</p>
            <h2>Сканди-эстетика без холодности: уют, свет и продуманная простота.</h2>
            <p>
              Nord Muse соединяет функциональность северного дизайна и мягкость повседневного ухода.
              Мы убираем лишнее из формул, упаковки и визуального шума, чтобы оставить только то,
              что действительно нужно коже.
            </p>
            <ul class="check-list">
              <li>Подходит для чувствительной кожи</li>
              <li>Без резких отдушек и визуальной перегрузки</li>
              <li>Упаковка, которую приятно держать на открытой полке</li>
            </ul>
          </div>
        </section>

        <section class="ritual" id="ritual">
          <div class="section-heading reveal">
            <p class="eyebrow">Daily ritual</p>
            <h2>Три шага к естественному сиянию</h2>
          </div>

          <div class="ritual-steps">
            <article class="step reveal">
              <span>Шаг 1</span>
              <h3>Очищение</h3>
              <p>Cloud Cleanser удаляет макияж и сохраняет мягкость кожи даже после умывания.</p>
            </article>
            <article class="step reveal">
              <span>Шаг 2</span>
              <h3>Тон и защита</h3>
              <p>Nude Tint Serum выравнивает тон и оставляет живой сатиновый финиш.</p>
            </article>
            <article class="step reveal">
              <span>Шаг 3</span>
              <h3>Свежий акцент</h3>
              <p>Soft Sand Blush добавляет лицу тепло и натуральный объем за несколько секунд.</p>
            </article>
          </div>
        </section>

        <section class="cta reveal">
          <p class="eyebrow">Join the waiting list</p>
          <h2>Откройте осенний запуск коллекции раньше других</h2>
          <form class="subscribe-form">
            <label class="sr-only" for="email">Email</label>
            <input id="email" type="email" placeholder="Ваш email" />
            <button class="button button-primary" type="submit">Получить приглашение</button>
          </form>
        </section>
      </main>

      <footer class="site-footer" id="contacts">
        <div>
          <span class="brand-mark">NM</span>
          <p>Nord Muse Cosmetics</p>
        </div>
        <div class="footer-links">
          <a href="mailto:hello@nordmuse.ru">hello@nordmuse.ru</a>
          <a href="tel:+79990000000">+7 (999) 000-00-00</a>
        </div>
      </footer>
    </div>

    <script src="/script.js"></script>
  </body>
</html>
`;

const css = `:root {
  --bg: #f3ede4;
  --bg-soft: #f8f3eb;
  --surface: rgba(255, 251, 246, 0.72);
  --surface-strong: #f7efe4;
  --text: #43352b;
  --muted: #7f6d60;
  --line: rgba(92, 69, 54, 0.12);
  --accent: #d4b69a;
  --accent-deep: #b88c69;
  --shadow: 0 22px 60px rgba(88, 64, 48, 0.12);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: "Manrope", sans-serif;
  color: var(--text);
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.7), transparent 28%),
    linear-gradient(180deg, #efe6da 0%, #f6f0e8 42%, #efe8de 100%);
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.5), transparent 85%);
}

.page-shell {
  width: min(1180px, calc(100% - 32px));
  margin: 24px auto;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 28px;
  background: rgba(250, 245, 238, 0.66);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.site-header,
.site-footer,
.hero,
.benefits,
.catalog,
.philosophy,
.ritual,
.cta {
  padding-left: clamp(20px, 4vw, 56px);
  padding-right: clamp(20px, 4vw, 56px);
}

.site-header,
.site-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 22px;
  padding-bottom: 22px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(250, 245, 238, 0.82);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  text-decoration: none;
  color: inherit;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ead9c7, #ceb095);
  color: #fffaf4;
  font-size: 0.85rem;
  letter-spacing: 0.14em;
}

.brand-text,
.site-footer p {
  font-family: "Cormorant Garamond", serif;
  font-size: 1.7rem;
  margin: 0;
}

.site-nav {
  display: flex;
  gap: 28px;
}

.site-nav a,
.footer-links a {
  color: var(--muted);
  text-decoration: none;
}

.site-nav a:hover,
.footer-links a:hover {
  color: var(--text);
}

.menu-toggle {
  display: none;
  background: transparent;
  border: 0;
  padding: 0;
  width: 44px;
  height: 44px;
}

.menu-toggle span {
  display: block;
  width: 24px;
  height: 2px;
  margin: 6px auto;
  background: var(--text);
  border-radius: 99px;
}

.hero {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  padding-top: 64px;
  padding-bottom: 52px;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: 0.76rem;
  color: var(--muted);
  margin-bottom: 18px;
}

h1,
h2,
h3 {
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  line-height: 0.95;
  margin: 0;
}

h1 {
  font-size: clamp(3.2rem, 7vw, 6rem);
  max-width: 10ch;
}

h2 {
  font-size: clamp(2.4rem, 5vw, 4rem);
  margin-bottom: 18px;
}

h3 {
  font-size: 2rem;
  margin-bottom: 12px;
}

p {
  line-height: 1.7;
}

.hero-text,
.philosophy-copy p,
.step p,
.product-card p,
.benefits p {
  color: var(--muted);
  max-width: 58ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 22px;
  border-radius: 999px;
  text-decoration: none;
  border: 1px solid transparent;
  transition: transform 180ms ease, background-color 180ms ease, border-color 180ms ease;
  cursor: pointer;
  font: inherit;
}

.button:hover {
  transform: translateY(-2px);
}

.button-primary {
  background: var(--text);
  color: #fff8f1;
}

.button-secondary {
  color: var(--text);
  border-color: var(--line);
  background: rgba(255, 255, 255, 0.38);
}

.hero-visual {
  position: relative;
  min-height: 520px;
}

.hero-card {
  position: absolute;
  border-radius: 28px;
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: var(--shadow);
  backdrop-filter: blur(12px);
}

.hero-card-main {
  right: 0;
  top: 0;
  width: min(100%, 420px);
  padding: 32px;
  background:
    linear-gradient(180deg, rgba(255, 252, 248, 0.88), rgba(234, 219, 203, 0.75)),
    radial-gradient(circle at top, rgba(255, 255, 255, 0.55), transparent 44%);
}

.hero-card-main::after {
  content: "";
  display: block;
  height: 260px;
  margin-top: 28px;
  border-radius: 22px;
  background:
    radial-gradient(circle at 50% 24%, rgba(255, 255, 255, 0.75), transparent 32%),
    linear-gradient(160deg, #d8c1ab, #f3e7db 62%, #c9a88d);
}

.hero-card-accent {
  left: 12px;
  bottom: 18px;
  width: 240px;
  padding: 24px;
}

.card-label,
.benefits span,
.step span,
.product-card span {
  display: inline-block;
  margin-bottom: 12px;
  color: var(--accent-deep);
  font-size: 0.82rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.benefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding-bottom: 32px;
}

.benefits article,
.product-card,
.step,
.cta {
  border: 1px solid var(--line);
  background: rgba(255, 251, 247, 0.62);
  border-radius: 24px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.benefits article,
.step {
  padding: 24px;
}

.catalog,
.ritual {
  padding-top: 56px;
  padding-bottom: 56px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}

.product-grid,
.ritual-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.product-card {
  padding: 18px;
}

.product-art {
  height: 260px;
  border-radius: 20px;
  margin-bottom: 18px;
}

.product-art-one {
  background:
    radial-gradient(circle at 30% 26%, rgba(255, 255, 255, 0.68), transparent 18%),
    linear-gradient(160deg, #efe3d6, #c8a98b);
}

.product-art-two {
  background:
    radial-gradient(circle at 68% 22%, rgba(255, 255, 255, 0.7), transparent 18%),
    linear-gradient(160deg, #f1e7db, #d8bea3 56%, #b99373);
}

.product-art-three {
  background:
    radial-gradient(circle at 52% 28%, rgba(255, 255, 255, 0.65), transparent 18%),
    linear-gradient(160deg, #ead6ca, #d2ad95);
}

.philosophy {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 28px;
  padding-top: 56px;
  padding-bottom: 56px;
  align-items: center;
}

.philosophy-image {
  min-height: 480px;
  border-radius: 28px;
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.35), transparent),
    linear-gradient(150deg, #e8d8c6, #c5a386 70%, #f4ede4);
}

.image-blob {
  position: absolute;
  inset: 12%;
  border-radius: 36% 64% 42% 58% / 44% 41% 59% 56%;
  background:
    radial-gradient(circle at 40% 30%, rgba(255, 255, 255, 0.85), transparent 24%),
    rgba(255, 249, 242, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.38);
}

.check-list {
  list-style: none;
  padding: 0;
  margin: 28px 0 0;
  color: var(--muted);
}

.check-list li + li {
  margin-top: 14px;
}

.check-list li::before {
  content: "•";
  color: var(--accent-deep);
  margin-right: 10px;
}

.cta {
  margin: 0 clamp(20px, 4vw, 56px) 56px;
  padding: clamp(24px, 4vw, 40px);
  text-align: center;
  background:
    radial-gradient(circle at top, rgba(255, 255, 255, 0.54), transparent 36%),
    linear-gradient(135deg, rgba(231, 214, 196, 0.7), rgba(251, 247, 242, 0.82));
}

.subscribe-form {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 26px;
}

.subscribe-form input {
  min-width: min(100%, 320px);
  min-height: 52px;
  border-radius: 999px;
  border: 1px solid var(--line);
  padding: 0 18px;
  background: rgba(255, 255, 255, 0.72);
  font: inherit;
}

.site-footer {
  border-top: 1px solid var(--line);
}

.footer-links {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 700ms ease, transform 700ms ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 920px) {
  .hero,
  .philosophy,
  .benefits,
  .product-grid,
  .ritual-steps {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    min-height: 420px;
  }

  .hero-card-main,
  .hero-card-accent {
    position: relative;
    inset: auto;
    width: 100%;
  }

  .hero-card-accent {
    margin-top: 16px;
  }

  .section-heading {
    align-items: start;
    flex-direction: column;
  }
}

@media (max-width: 760px) {
  .page-shell {
    width: min(100% - 16px, 100%);
    margin: 8px auto;
    border-radius: 22px;
  }

  .menu-toggle {
    display: inline-block;
  }

  .site-nav {
    position: absolute;
    top: calc(100% + 10px);
    right: 20px;
    left: 20px;
    display: none;
    flex-direction: column;
    gap: 14px;
    padding: 18px;
    border-radius: 20px;
    background: rgba(250, 245, 238, 0.96);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
  }

  .site-nav.is-open {
    display: flex;
  }

  h1 {
    max-width: 100%;
  }

  .site-footer {
    align-items: start;
    flex-direction: column;
    gap: 16px;
  }
}
`;

const js = `const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
`;

function response(body, contentType) {
  return new Response(body, {
    headers: {
      "content-type": contentType,
      "cache-control": "public, max-age=300"
    }
  });
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);

    if (pathname === "/" || pathname === "/index.html") {
      return response(html, "text/html; charset=utf-8");
    }

    if (pathname === "/styles.css") {
      return response(css, "text/css; charset=utf-8");
    }

    if (pathname === "/script.js") {
      return response(js, "application/javascript; charset=utf-8");
    }

    if (pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }

    return new Response("Not found", { status: 404 });
  }
};
