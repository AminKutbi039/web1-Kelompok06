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

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      message.className = 'form-message error';
      message.textContent = 'Periksa kembali data pelanggan, perangkat, keluhan, dan tanggal pengajuan.';
      return;
    }
    const selected = serviceSelect.selectedOptions[0];
    const request = {
      id: `FS-${Date.now().toString().slice(-8)}`,
      team: form.querySelector('#team').value.trim(),
      leader: form.querySelector('#leader').value.trim(),
      issue: form.querySelector('#issue').value.trim(),
      email: form.querySelector('#email').value.trim(),
      phone: form.querySelector('#phone').value.trim() || '-',
      category: selected.textContent.split(' — ')[0],
      fee: Number(selected.dataset.fee || 0),
      date: form.querySelector('#date').value,
      createdAt: new Date().toISOString(),
      status: 'Menunggu'
    };
    try {
      const key = 'fixcare-registrations';
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      const requests = Array.isArray(saved) ? saved : [];
      const duplicate = requests.some((item) =>
        item.team?.toLocaleLowerCase('id') === request.team.toLocaleLowerCase('id')
      );
      if (duplicate) {
        message.className = 'form-message error';
        message.textContent = 'Perangkat dengan identitas tersebut sudah tercatat pada antrean servis.';
        return;
      }
      requests.unshift(request);
      localStorage.setItem(key, JSON.stringify(requests));
      message.className = 'form-message success';
      message.textContent = `Permintaan servis berhasil dicatat. Kode: ${request.id}. Estimasi awal ${formatRupiah(request.fee)}; biaya akhir dikonfirmasi setelah pemeriksaan teknisi.`;
      form.reset();
      updateEstimate();
    } catch (error) {
      message.className = 'form-message error';
      message.textContent = 'Permintaan tervalidasi, tetapi browser tidak mengizinkan penyimpanan antrean. Coba gunakan Live Server.';
    }
  });
});
