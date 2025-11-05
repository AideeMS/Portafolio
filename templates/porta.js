// Animación simple del título en el inicio
document.addEventListener('DOMContentLoaded', () => {
  const text = document.querySelector('.hero h2 span');
  let glow = false;
  setInterval(() => {
    text.style.textShadow = glow
      ? '0 0 10px #00ffff, 0 0 20px #00ffff'
      : 'none';
    glow = !glow;
  }, 800);
});
