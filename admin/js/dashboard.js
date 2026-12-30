document.addEventListener('DOMContentLoaded', () => {
  const storageKey = 'fixcare-teams-v1';
  const initialTeams = [
    { name: 'ASUS VivoBook 14', leader: 'Nadia Putri', category: 'Instalasi software', status: 'Menunggu', score: 75000 },
    { name: 'Lenovo IdeaPad 3', leader: 'Rizky Ananda', category: 'Perbaikan hardware', status: 'Diproses', score: 250000 },
    { name: 'Acer Aspire 5', leader: 'Dewi Lestari', category: 'Perawatan perangkat', status: 'Selesai', score: 100000 },
    { name: 'HP Pavilion 15', leader: 'Fajar Maulana', category: 'Instalasi software', status: 'Menunggu', score: 75000 },
    { name: 'PC Rakitan', leader: 'Salsa Nabila', category: 'Perbaikan hardware', status: 'Diproses', score: 350000 },
    { name: 'Dell Inspiron', leader: 'Alya Rahma', category: 'Perawatan perangkat', status: 'Selesai', score: 100000 },
    { name: 'MacBook Air', leader: 'Reno Saputra', category: 'Instalasi software', status: 'Menunggu', score: 75000 },
    { name: 'ASUS TUF Gaming', leader: 'Mira Safitri', category: 'Perbaikan hardware', status: 'Selesai', score: 450000 }
  ];
  let teams = initialTeams;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) teams = parsed;
    }
  } catch (error) { /* Gunakan data awal bila penyimpanan tidak tersedia atau rusak. */ }
  window.fixcareTeams = teams;
  const updateSummary = () => {
    const count = (status) => teams.filter((team) => team.status === status).length;
    const total = document.querySelector('#totalTeams');
    if (total) total.textContent = String(teams.length);
    const pending = document.querySelector('#pendingTeams');
    if (pending) pending.textContent = String(count('Menunggu'));
    const processing = document.querySelector('#verifiedTeams');
    if (processing) processing.textContent = String(count('Diproses') + count('Selesai'));
    const rejected = document.querySelector('#rejectedTeams');
    if (rejected) rejected.textContent = String(count('Ditolak'));
  };
  updateSummary();
});
