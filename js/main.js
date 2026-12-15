// Menú móvil
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// Filtro de plantas
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    const f = chip.dataset.filter;
    document.querySelectorAll('#catalogo .product').forEach(p => {
      p.classList.toggle('is-hidden', f !== 'todas' && p.dataset.cat !== f);
    });
  });
});

// Formulario demo
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  document.getElementById('form-note').hidden = false;
});

document.getElementById('year').textContent = new Date().getFullYear();
