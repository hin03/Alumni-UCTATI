
// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('navmenu');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('show');
  });
}

// Back to top
const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) backToTop.classList.add('show');
  else backToTop.classList.remove('show');
});

// Directory filtering (simple client-side demo)
const searchInput = document.getElementById('searchInput');
const yearFilter = document.getElementById('yearFilter');
const deptFilter = document.getElementById('deptFilter');
const grid = document.getElementById('directoryGrid');

function filterDirectory() {
  if (!grid) return;
  const q = (searchInput?.value || '').toLowerCase();
  const year = yearFilter?.value || '';
  const dept = deptFilter?.value || '';
  grid.querySelectorAll('.alumni').forEach(card => {
    const name = card.dataset.name.toLowerCase();
    const cYear = card.dataset.year;
    const field = card.dataset.field;
    const match =
      (!q || name.includes(q)) &&
      (!year || cYear === year) &&
      (!dept || field === dept);
    card.style.display = match ? '' : 'none';
  });
}

[searchInput, yearFilter, deptFilter].forEach(el => el && el.addEventListener('input', filterDirectory));
filterDirectory();
