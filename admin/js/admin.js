document.addEventListener('DOMContentLoaded', () => {
  // Preferensi tema memakai atribut data-bs-theme dari Bootstrap 5.3.
  const themeButton = document.querySelector('#themeToggle');
  if (themeButton) {
    themeButton.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
      const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-bs-theme', nextTheme);
      try { localStorage.setItem('fixcare-theme', nextTheme); } catch (error) { /* Penyimpanan mungkin dinonaktifkan browser. */ }
    });
    try {
      const savedTheme = localStorage.getItem('fixcare-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.setAttribute('data-bs-theme', savedTheme);
    } catch (error) { /* Halaman tetap dapat digunakan tanpa localStorage. */ }
  }
});
