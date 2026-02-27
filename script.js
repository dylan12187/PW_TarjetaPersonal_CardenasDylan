// ============================================
//  script.js — Interactividad del CV
// ============================================

// --- 1. Tema claro / oscuro ---
const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('cvTheme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('cvTheme', isDark ? 'dark' : 'light');
});

// --- 2. Animar barras de skills al cargar ---
window.addEventListener('load', () => {
  // Barras de habilidades
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target; }, 300);
  });

  // Barras de idiomas
  document.querySelectorAll('.lang-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target; }, 500);
  });
});

// --- 3. Hover en tarjetas de proyecto: mostrar brillo ---
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, var(--accent-light) 0%, var(--card-bg) 70%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// --- 4. Aparición progresiva de secciones al hacer scroll ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section').forEach((section, i) => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = `opacity 0.5s ${i * 0.1}s ease, transform 0.5s ${i * 0.1}s ease`;
  observer.observe(section);
});
