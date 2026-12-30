document.addEventListener('DOMContentLoaded', () => {
  const storageKey = 'fixcare-teams-v1';
  const registrationsKey = 'fixcare-registrations';
  const table = document.querySelector('#teamTable');
  const searchInput = document.querySelector('#searchInput');
  const statusFilter = document.querySelector('#statusFilter');
  const resultCount = document.querySelector('#resultCount');
  const errorAlert = document.querySelector('#errorAlert');
  const addForm = document.querySelector('#addForm');
  let deleteTarget = null;
  let sortColumn = -1;
  let sortAscending = true;
  const initialTeams = [
    { name: 'ASUS VivoBook 14', leader: 'Nadia Putri', category: 'Instalasi software', status: 'Menunggu', score: 75000, technician: 'Andi Pratama' },
    { name: 'Lenovo IdeaPad 3', leader: 'Rizky Ananda', category: 'Perbaikan hardware', status: 'Diproses', score: 250000, technician: 'Bima Saputra' },
    { name: 'Acer Aspire 5', leader: 'Dewi Lestari', category: 'Perawatan perangkat', status: 'Selesai', score: 100000, technician: 'Andi Pratama' },
    { name: 'HP Pavilion 15', leader: 'Fajar Maulana', category: 'Instalasi software', status: 'Menunggu', score: 75000, technician: 'Andi Pratama' },
    { name: 'PC Rakitan', leader: 'Salsa Nabila', category: 'Perbaikan hardware', status: 'Diproses', score: 350000, technician: 'Citra Dewi' },
    { name: 'Dell Inspiron', leader: 'Alya Rahma', category: 'Perawatan perangkat', status: 'Selesai', score: 100000, technician: 'Andi Pratama' },
    { name: 'MacBook Air', leader: 'Reno Saputra', category: 'Instalasi software', status: 'Menunggu', score: 75000, technician: 'Andi Pratama' },
    { name: 'ASUS TUF Gaming', leader: 'Mira Safitri', category: 'Perbaikan hardware', status: 'Selesai', score: 450000, technician: 'Bima Saputra' }
  ];
  let teams = initialTeams;
  try {
    const savedTeams = localStorage.getItem(storageKey);
    if (savedTeams) {
      const parsedTeams = JSON.parse(savedTeams);
      if (Array.isArray(parsedTeams)) teams = parsedTeams;
    }
  } catch (error) { /* Gunakan data awal bila localStorage tidak tersedia. */ }

  const mergeVerifiedRegistrations = () => {
    let registrations = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(registrationsKey) || '[]');
      registrations = Array.isArray(parsed) ? parsed : [];
    } catch (error) { registrations = []; }
    registrations.filter((item) => item.status === 'Diproses' || item.status === 'Selesai').forEach((item) => {
      const existing = teams.find((team) => team.registrationId === item.id || String(team.name || '').toLocaleLowerCase('id') === String(item.team || '').toLocaleLowerCase('id'));
      if (existing) {
        existing.name = item.team; existing.leader = item.leader; existing.category = item.category;
        existing.status = item.status; existing.registrationId = item.id;
      } else {
        teams.push({ name: item.team, leader: item.leader, category: item.category, status: item.status, score: Number(item.fee) || 0, registrationId: item.id });
      }
    });
    try { localStorage.setItem(storageKey, JSON.stringify(teams)); } catch (error) { /* Data tetap dirender di halaman. */ }
  };
  mergeVerifiedRegistrations();

  const saveTeams = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(teams)); }
    catch (error) { showAlert('Penyimpanan browser tidak tersedia. Perubahan hanya berlaku selama halaman dibuka.'); }
  };
  const showAlert = (message) => { errorAlert.textContent = message; errorAlert.classList.remove('d-none'); };
  const clearAlert = () => { errorAlert.textContent = ''; errorAlert.classList.add('d-none'); };
  const showToast = (message) => {
    document.querySelector('#adminToastMessage').textContent = message;
    bootstrap.Toast.getOrCreateInstance(document.querySelector('#adminToast')).show();
  };
  const badgeClass = (status) => ({ Selesai: 'text-bg-success', Menunggu: 'text-bg-warning', Diproses: 'text-bg-info', Ditolak: 'text-bg-danger' }[status] || 'text-bg-secondary');
  const renderRows = () => {
    const query = searchInput.value.trim().toLocaleLowerCase('id');
    const selectedStatus = statusFilter.value;
    let filtered = teams.filter((team) => {
      const matchesText = `${team.name} ${team.leader}`.toLocaleLowerCase('id').includes(query);
      const matchesStatus = selectedStatus === 'all' || team.status === selectedStatus;
      return matchesText && matchesStatus;
    });
    if (sortColumn >= 0) {
      const keys = ['name', 'leader', 'category', 'status', 'technician'];
      const key = keys[sortColumn];
      filtered.sort((a, b) => String(a[key]).localeCompare(String(b[key]), 'id', { numeric: true }) * (sortAscending ? 1 : -1));
    }
    table.replaceChildren();
    filtered.forEach((team) => {
      const row = document.createElement('tr');
      [team.name, team.leader, team.category].forEach((value) => {
        const cell = document.createElement('td'); cell.textContent = value; row.append(cell);
      });
      const statusCell = document.createElement('td');
      const badge = document.createElement('span'); badge.className = `badge ${badgeClass(team.status)}`; badge.textContent = team.status; statusCell.append(badge); row.append(statusCell);
      const technicianCell = document.createElement('td'); technicianCell.textContent = team.technician || 'Belum ditentukan'; row.append(technicianCell);
      const actionCell = document.createElement('td');
      const detailButton = document.createElement('button'); detailButton.type = 'button'; detailButton.className = 'btn btn-sm btn-outline-primary me-1'; detailButton.textContent = 'Detail'; detailButton.dataset.bsToggle = 'modal'; detailButton.dataset.bsTarget = '#detailModal';
      Object.entries({ team: team.name, leader: team.leader, category: team.category, status: team.status, score: String(team.score), technician: team.technician || 'Belum ditentukan' }).forEach(([key, value]) => { detailButton.dataset[key] = value; });
      const deleteButton = document.createElement('button'); deleteButton.type = 'button'; deleteButton.className = 'btn btn-sm btn-outline-danger'; deleteButton.textContent = 'Hapus'; deleteButton.dataset.bsToggle = 'modal'; deleteButton.dataset.bsTarget = '#deleteModal'; deleteButton.dataset.team = team.name;
      actionCell.append(detailButton, deleteButton); row.append(actionCell); table.append(row);
    });
    resultCount.textContent = `Menampilkan ${filtered.length} dari ${teams.length} perangkat.`;
  };

  searchInput.addEventListener('input', renderRows);
  statusFilter.addEventListener('change', renderRows);
  document.querySelectorAll('[data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      const column = Number(button.dataset.sort);
      sortAscending = sortColumn === column ? !sortAscending : true;
      sortColumn = column;
      renderRows();
    });
  });

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!addForm.reportValidity()) return;
    const name = document.querySelector('#newTeam').value.trim();
    const leader = document.querySelector('#newLeader').value.trim();
    const category = document.querySelector('#newCategory').value;
    if (teams.some((team) => team.name.toLocaleLowerCase('id') === name.toLocaleLowerCase('id'))) {
      showAlert('Nama perangkat sudah terdaftar. Gunakan nama perangkat yang berbeda.');
      return;
    }
    clearAlert();
    teams.push({ name, leader, category, status: 'Menunggu', score: 0, technician: 'Belum ditentukan' });
    saveTeams(); renderRows();
    bootstrap.Modal.getOrCreateInstance(document.querySelector('#addModal')).hide();
    addForm.reset(); showToast('Perangkat berhasil ditambahkan.');
  });

  // Bootstrap show.bs.modal menyediakan relatedTarget untuk tombol pemicu modal.
  document.querySelector('#detailModal').addEventListener('show.bs.modal', (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) return;
    const fields = { detailTeam: 'team', detailLeader: 'leader', detailCategory: 'category', detailStatus: 'status', detailScore: 'score', detailTechnician: 'technician' };
    Object.entries(fields).forEach(([elementId, dataKey]) => { document.getElementById(elementId).textContent = trigger.dataset[dataKey] || '-'; });
  });
  document.querySelector('#deleteModal').addEventListener('show.bs.modal', (event) => {
    deleteTarget = event.relatedTarget;
    document.querySelector('#deleteName').textContent = deleteTarget?.dataset.team || '';
  });
  document.querySelector('#confirmDelete').addEventListener('click', () => {
    if (!deleteTarget) return;
    const targetName = deleteTarget.dataset.team;
    teams = teams.filter((team) => team.name !== targetName);
    saveTeams(); renderRows(); deleteTarget = null;
    bootstrap.Modal.getOrCreateInstance(document.querySelector('#deleteModal')).hide();
    showToast('Data perangkat berhasil dihapus.');
  });
  window.addEventListener('storage', (event) => {
    if (event.key === registrationsKey || event.key === storageKey) {
      if (event.key === storageKey) {
        try { const parsed = JSON.parse(event.newValue || '[]'); if (Array.isArray(parsed)) teams = parsed; } catch (error) { /* Abaikan data rusak. */ }
      }
      mergeVerifiedRegistrations();
      renderRows();
    }
  });
  renderRows();
});
