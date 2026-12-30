document.addEventListener('DOMContentLoaded', () => {
  const storageKey = 'fixcare-registrations';
  const devicesKey = 'fixcare-teams-v1';
  const table = document.querySelector('#historyTable');
  const search = document.querySelector('#historySearch');
  const statusFilter = document.querySelector('#historyStatus');
  const count = document.querySelector('#historyCount');
  const rupiah = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value) || 0);
  const dateFormat = (value) => {
    if (!value) return '-';
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
  };
  const badgeClass = (status) => ({
    Menunggu: 'text-bg-warning', Diproses: 'text-bg-info',
    Selesai: 'text-bg-success', Ditolak: 'text-bg-danger'
  }[status] || 'text-bg-secondary');
  const readArray = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) { return []; }
  };
  let requests = readArray(storageKey);

  const syncDevice = (request) => {
    const devices = readArray(devicesKey);
    const existing = devices.find((device) => device.registrationId === request.id ||
      String(device.name || '').toLocaleLowerCase('id') === String(request.team || '').toLocaleLowerCase('id'));
    const device = {
      name: request.team, leader: request.leader, category: request.category,
      status: request.status, score: Number(request.fee) || 0, registrationId: request.id
    };
    if (existing) Object.assign(existing, device);
    else devices.push(device);
    localStorage.setItem(devicesKey, JSON.stringify(devices));
  };

  const updateStatus = (id, nextStatus) => {
    const item = requests.find((request) => request.id === id);
    if (!item) return;
    item.status = nextStatus;
    try {
      localStorage.setItem(storageKey, JSON.stringify(requests));
      if (nextStatus === 'Diproses' || nextStatus === 'Selesai') syncDevice(item);
      render();
    } catch (error) {
      alert('Perubahan tidak dapat disimpan. Periksa pengaturan penyimpanan browser.');
    }
  };

  const render = () => {
    const query = search.value.trim().toLocaleLowerCase('id');
    const selectedStatus = statusFilter.value;
    const filtered = requests.filter((item) => {
      const searchable = `${item.id || ''} ${item.team || ''} ${item.leader || ''} ${item.issue || ''}`.toLocaleLowerCase('id');
      return searchable.includes(query) && (selectedStatus === 'all' || (item.status || 'Menunggu') === selectedStatus);
    });
    table.replaceChildren();
    if (!filtered.length) {
      const row = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 8;
      cell.className = 'text-center text-secondary py-4';
      cell.textContent = requests.length ? 'Tidak ada data yang sesuai dengan pencarian.' : 'Belum ada permintaan servis. Kirim formulir melalui halaman Kontak untuk melihat antrean di sini.';
      row.append(cell);
      table.append(row);
    }
    filtered.forEach((item) => {
      const row = document.createElement('tr');
      const values = [item.id || '-', item.team || '-', item.leader || '-', item.category || '-', dateFormat(item.date), rupiah(item.fee)];
      values.forEach((value, index) => {
        const cell = document.createElement('td');
        cell.textContent = value;
        if (index === 0) cell.className = 'small fw-semibold text-primary';
        row.append(cell);
      });
      const statusCell = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = `badge ${badgeClass(item.status || 'Menunggu')}`;
      badge.textContent = item.status || 'Menunggu';
      statusCell.append(badge);
      row.append(statusCell);

      const actionCell = document.createElement('td');
      actionCell.className = 'text-nowrap';
      if ((item.status || 'Menunggu') === 'Menunggu') {
        const process = document.createElement('button');
        process.type = 'button';
        process.className = 'btn btn-sm btn-primary me-1 mb-1';
        process.textContent = 'Proses';
        process.addEventListener('click', () => updateStatus(item.id, 'Diproses'));
        const reject = document.createElement('button');
        reject.type = 'button';
        reject.className = 'btn btn-sm btn-outline-danger mb-1';
        reject.textContent = 'Tolak';
        reject.addEventListener('click', () => updateStatus(item.id, 'Ditolak'));
        actionCell.append(process, reject);
      } else if (item.status === 'Diproses') {
        const finish = document.createElement('button');
        finish.type = 'button';
        finish.className = 'btn btn-sm btn-success';
        finish.textContent = 'Selesai';
        finish.addEventListener('click', () => updateStatus(item.id, 'Selesai'));
        actionCell.append(finish);
      } else {
        const note = document.createElement('span');
        note.className = `small fw-semibold ${item.status === 'Selesai' ? 'text-success' : 'text-danger'}`;
        note.textContent = item.status === 'Selesai' ? 'Servis selesai' : 'Permintaan ditolak';
        actionCell.append(note);
      }
      row.append(actionCell);
      table.append(row);
    });
    count.textContent = `Menampilkan ${filtered.length} dari ${requests.length} permintaan servis.`;
    document.querySelector('#totalRegistrations').textContent = String(requests.length);
    document.querySelector('#pendingRegistrations').textContent = String(requests.filter((item) => (item.status || 'Menunggu') === 'Menunggu').length);
    document.querySelector('#totalFees').textContent = rupiah(requests.reduce((total, item) => total + (Number(item.fee) || 0), 0));
  };

  search.addEventListener('input', render);
  statusFilter.addEventListener('change', render);
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey) { requests = readArray(storageKey); render(); }
  });
  render();
});
