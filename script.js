// =============================================
//  TARJETA PERSONAL - Dylan Cárdenas Arellanes
//  script.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------
  // 1. ANIMAR BARRAS DE SKILLS AL CARGAR
  // --------------------------------------------------
  const skillFills = document.querySelectorAll('.skill-fill');
  skillFills.forEach(bar => {
    const targetWidth = bar.getAttribute('data-width') + '%';
    // Pequeño delay para que la animación sea visible
    setTimeout(() => {
      bar.style.width = targetWidth;
    }, 400);
  });

  // --------------------------------------------------
  // 2. TOGGLE MODO OSCURO / CLARO
  // --------------------------------------------------
  const themeBtn = document.getElementById('themeToggle');
  const body = document.body;

  themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
      themeBtn.textContent = '☀️ Modo Claro';
    } else {
      themeBtn.textContent = '🌙 Modo Oscuro';
    }
  });

  // --------------------------------------------------
  // 3. MOSTRAR / OCULTAR LISTA DE INTERESES
  // --------------------------------------------------
  const toggleBtn   = document.getElementById('toggleIntereses');
  const interesesGrid = document.getElementById('interesesGrid');

  toggleBtn.addEventListener('click', () => {
    const isHidden = interesesGrid.classList.toggle('hidden');
    toggleBtn.textContent = isHidden ? 'Mostrar' : 'Ocultar';
  });

  // --------------------------------------------------
  // 4. MENSAJE DINÁMICO AL PASAR EL MOUSE SOBRE LA TARJETA
  // --------------------------------------------------
  const card = document.getElementById('card');
  const footerMsg = document.getElementById('footerMsg');
  const messages = [
    '👋 ¡Hola! Gracias por visitar mi tarjeta.',
    '💻 Apasionado por la programación y el aprendizaje.',
    '⚽ Fan del fútbol y del trabajo en equipo.',
    '🎯 Buscando crecer como desarrollador.',
    '📚 Actualmente cursando Servicio Social.',
  ];
  let msgIndex = 0;
  const defaultMsg = 'Última actualización: 2026';

  card.addEventListener('mouseenter', () => {
    footerMsg.textContent = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;
  });

  card.addEventListener('mouseleave', () => {
    footerMsg.textContent = defaultMsg;
  });

  // --------------------------------------------------
  // 5. ANIMACIÓN DE ENTRADA DE LA TARJETA
  // --------------------------------------------------
  const cardWrapper = document.querySelector('.card-wrapper');
  cardWrapper.style.opacity = '0';
  cardWrapper.style.transform = 'translateY(24px)';
  cardWrapper.style.transition = 'opacity .6s ease, transform .6s ease';

  requestAnimationFrame(() => {
    setTimeout(() => {
      cardWrapper.style.opacity = '1';
      cardWrapper.style.transform = 'translateY(0)';
    }, 80);
  });

});
