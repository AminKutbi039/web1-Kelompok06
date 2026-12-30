document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('#menuBtn');
  const navigation = document.querySelector('#navLinks');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const form = document.querySelector('#registerForm');
  if (!form) return;
  const message = document.querySelector('#formMessage');
  const serviceSelect = form.querySelector('#category');
  const feeCategory = document.querySelector('#feeCategory');
  const feeOutput = document.querySelector('#registrationFee');
  const formatRupiah = (amount) => new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0
  }).format(amount);

  const updateEstimate = () => {
    const selected = serviceSelect.selectedOptions[0];
    const fee = Number(selected?.dataset.fee || 0);
    feeCategory.textContent = serviceSelect.value ? selected.textContent.split(' — ')[0] : 'Belum dipilih';
    feeOutput.textContent = formatRupiah(fee);
  };
  serviceSelect.addEventListener('change', updateEstimate);
  updateEstimate();

});
