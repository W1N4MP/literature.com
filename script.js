/* ========================================
   РУССКАЯ ЛИТЕРАТУРА 2025–2026 — ANIMATIONS (FIXED)
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. SCROLL REVEAL — Безопасное появление
  const entries = document.querySelectorAll('.literary-entry');
  
  // Добавляем класс для анимации ТОЛЬКО если JS загрузился
  entries.forEach(el => el.classList.add('init-animate'));

  const observer = new IntersectionObserver((observerEntries) => {
    observerEntries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Экономим ресурсы
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  entries.forEach(el => observer.observe(el));

  // 2. STICKY NAV — Появление после hero
  const nav = document.getElementById('stickyNav');
  const hero = document.getElementById('hero');
  let navShown = false;

  function handleScrollNav() {
    if (!hero || !nav) return;
    const heroBottom = hero.getBoundingClientRect().bottom;
    if (heroBottom <= 0 && !navShown) {
      nav.classList.add('visible');
      navShown = true;
    } else if (heroBottom > 0 && navShown) {
      nav.classList.remove('visible');
      navShown = false;
    }
  }
  window.addEventListener('scroll', handleScrollNav, { passive: true });

  // 3. PARALLAX — Фон и hero-контент
  const inkBg = document.getElementById('inkBg');
  const heroContent = hero.querySelector('.hero-content');

  function handleParallax() {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrollY * 0.35}px)`;
      heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.9));
      inkBg.style.transform = `translateY(${scrollY * 0.15}px) scale(1.02)`;
    }
  }
  window.addEventListener('scroll', handleParallax, { passive: true });

  // 4. TYPING EFFECT — Подзаголовок
  const subtitle = document.querySelector('.subtitle');
  if (subtitle) {
    const originalText = subtitle.textContent;
    subtitle.textContent = '';
    let idx = 0;
    function typeText() {
      if (idx < originalText.length) {
        subtitle.textContent += originalText.charAt(idx);
        idx++;
        setTimeout(typeText, 40 + Math.random() * 50);
      }
    }
    setTimeout(typeText, 1800);
  }

  // 5. SMOOTH ANCHOR SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      const offset = nav.offsetHeight || 0;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset - 20,
        behavior: 'smooth'
      });
    });
  });

  // 6. INK HOVER EFFECT — Цитаты
  const quotes = document.querySelectorAll('blockquote');
  quotes.forEach(q => {
    q.addEventListener('mouseenter', () => {
      q.style.transform = 'scale(1.02)';
      q.style.boxShadow = '0 8px 24px rgba(107, 45, 62, 0.12)';
    });
    q.addEventListener('mouseleave', () => {
      q.style.transform = 'scale(1)';
      q.style.boxShadow = 'none';
    });
  });

  // 7. DYNAMIC YEAR HIGHLIGHT
  const yearMarkers = document.querySelectorAll('.year-marker');
  const yearObserver = new IntersectionObserver((list) => {
    list.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.color = '#b89548';
        entry.target.style.textShadow = '0 0 12px rgba(184, 149, 72, 0.3)';
      } else {
        entry.target.style.color = '';
        entry.target.style.textShadow = '';
      }
    });
  }, { threshold: 0.5 });
  yearMarkers.forEach(el => yearObserver.observe(el));

  // 8. CONSOLE
  console.log('%c «Классика не стареет. Она просто ждёт нового издания.» ', 'background: #6b2d3e; color: #f4f1ea; font-size: 16px; padding: 8px; border-radius: 4px;');
});