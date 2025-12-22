// theme.js

// Change theme and save to localStorage
function changeTheme(bg, accent, searchBg, searchShadow, searchIconColor) {
  document.documentElement.style.setProperty('--bg-color', bg);
  document.documentElement.style.setProperty('--accent-color', accent);
  document.documentElement.style.setProperty('--search-bg', searchBg);
  document.documentElement.style.setProperty('--search-shadow', searchShadow);
  document.documentElement.style.setProperty('--search-icon-color', searchIconColor);
  document.body.style.backgroundColor = bg;
  // Optionally update header/footer backgrounds if needed
  const header = document.querySelector('header');
  const footer = document.querySelector('footer');
  if (header) header.style.backgroundColor = bg;
  if (footer) footer.style.backgroundColor = bg;
  localStorage.setItem('arez_theme', JSON.stringify({ bg, accent, searchBg, searchShadow, searchIconColor }));
}

// Load saved theme on every page
window.addEventListener('DOMContentLoaded', () => {
  const saved = JSON.parse(localStorage.getItem('arez_theme'));
  if (saved) {
    changeTheme(saved.bg, saved.accent, saved.searchBg, saved.searchShadow, saved.searchIconColor);
  }
});

// Dropdown logic (single version, no duplicates)
function toggleDropdown() {
  const d = document.getElementById('myDropdown');
  if (d) d.classList.toggle('show');
}

window.addEventListener('click', function(e) {
  if (!e.target.matches('.dropbtn') && !e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown-content').forEach(dd => dd.classList.remove('show'));
  }
});

