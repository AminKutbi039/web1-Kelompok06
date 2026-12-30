document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('#menuBtn');
  const navigation = document.querySelector('#navLinks');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

});
