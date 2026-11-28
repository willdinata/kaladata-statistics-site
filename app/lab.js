// NusaStat Lab Statistik Eksperimental Controller
document.addEventListener('DOMContentLoaded', () => {
  if (typeof NUSASTAT_DATA === 'undefined' || typeof NUSASTAT_PROVINSI === 'undefined' || typeof NUSASTAT_LAB === 'undefined' || typeof NUSASTAT_CHARTS === 'undefined') return;

  // --- Modul 1: Small Area Estimation / Kerentanan ---
  const labPilihProvinsi = document.getElementById('labPilihProvinsi');
  const labDetailProvinsi = document.getElementById('labDetailProvinsi');
  const provs = NUSASTAT_PROVINSI.data;

  if (labPilihProvinsi && labDetailProvinsi) {
    labPilihProvinsi.innerHTML = provs.map((p, idx) => `<option value="${p.nama}">${p.nama}</option>`).join('');

    function updateLabProvinsi(namaProv) {
      const p = provs.find(item => item.nama === namaProv);
      const kerentananData = NUSASTAT_LAB.kerentanan[namaProv];
      if (!p || !kerentananData) return;

      const indeks = kerentananData.indeksKerentanan;
      // Render visual bar for vulnerability index (0-100)
      const barVisual = `
        <div style="background: var(--border); border-radius: 4px; overflow: hidden; height: 16px; width: 100%; margin: 0.5rem 0;">
          <div style="background: var(--accent); width: ${indeks}%; height: 100%; border-radius: 4px;"></div>
        </div>
      `;

      labDetailProvinsi.innerHTML = `
        <h3>Wilayah: ${p.nama}</h3>
        <p><strong>Populasi Sensus 2020:</strong> ${NUSASTAT_CHARTS.fmtID(p.populasi, 2)} juta jiwa <span class="chip">${p.sumber} · ${p.tahun}</span></p>
        <p><strong>Indeks kerentanan — estimasi eksperimental (model):</strong> ${NUSASTAT_CHARTS.fmtID(indeks, 1)} / 100</p>
        ${barVisual}
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;"><em>${kerentananData.catatan}</em></p>
      `;
    }

    updateLabProvinsi(provs[0].nama);
    labPilihProvinsi.addEventListener('change', (e) => {
      updateLabProvinsi(e.target.value);
    });
  }

  // --- Modul 2: PDB Kilat dari Cahaya Malam ---
  const grafikKilat = document.getElementById('grafikKilat');
  const toggleResmi = document.getElementById('toggleResmi');
  let showResmiMarkers = false;

  function renderKilat() {
    if (!grafikKilat) return;
    const series = NUSASTAT_LAB.pdbKilat;
    let svg = NUSASTAT_CHARTS.lineChart(series, { width: 800, height: 300 });
    
    if (showResmiMarkers) {
      // Add text overlay or note that official PDB annual growth is available
      svg = svg.replace('</svg>', `
        <g>
          <rect x="500" y="35" width="265" height="50" rx="4" fill="#1e3a8a" opacity="0.9" />
          <text x="515" y="55" fill="#ffffff" font-size="11" font-weight="600">PDB Resmi Tahunan (BPS):</text>
          <text x="515" y="72" fill="#93c5fd" font-size="10">2022: 5,31% | 2023: 5,05% | 2024: 5,03%</text>
        </g>
      </svg>`);
    }
    grafikKilat.innerHTML = svg;
  }

  renderKilat();
  if (toggleResmi) {
    toggleResmi.addEventListener('click', () => {
      showResmiMarkers = !showResmiMarkers;
      toggleResmi.classList.toggle('aktif', showResmiMarkers);
      toggleResmi.textContent = showResmiMarkers ? "Sembunyikan Marker PDB Resmi Tahunan" : "Tampilkan Marker PDB Resmi Tahunan";
      renderKilat();
    });
  }

  // --- Modul 3: Indeks Mobilitas & Wisata ---
  const labPilihAsal = document.getElementById('labPilihAsal');
  const grafikMobilitas = document.getElementById('grafikMobilitas');
  const provNames = provs.map(p => p.nama);

  if (labPilihAsal && grafikMobilitas) {
    labPilihAsal.innerHTML = provNames.map(nama => `<option value="${nama}">${nama}</option>`).join('');

    function updateMobilitas(asal) {
      const flows = NUSASTAT_LAB.mobilitas[asal] || [];
      const chartData = flows.map(f => ({ label: f.tujuan, value: f.bobot }));
      grafikMobilitas.innerHTML = NUSASTAT_CHARTS.hbarChart(chartData, { width: 800, height: 260 });
    }

    updateMobilitas(provNames[0]);
    labPilihAsal.addEventListener('change', (e) => {
      updateMobilitas(e.target.value);
    });
  }

  // --- Modul 4: Inflasi Scanner ---
  const grafikScanner = document.getElementById('grafikScanner');
  const scannerButtons = document.querySelectorAll('section .toggle-btn[data-komoditas]');
  let currentKomoditas = 'beras';

  function renderScanner() {
    if (!grafikScanner) return;
    const data = NUSASTAT_LAB.inflasiScanner.map(d => ({
      label: "Hari " + d.hari,
      value: d[currentKomoditas]
    }));
    grafikScanner.innerHTML = NUSASTAT_CHARTS.lineChart(data, { width: 800, height: 300 });
  }

  renderScanner();
  scannerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      scannerButtons.forEach(b => b.classList.remove('aktif'));
      btn.classList.add('aktif');
      currentKomoditas = btn.getAttribute('data-komoditas');
      renderScanner();
    });
  });

  // --- Modul 5: Perdagangan Pelabuhan ---
  const labPilihPelabuhan = document.getElementById('labPilihPelabuhan');
  const grafikPelabuhan = document.getElementById('grafikPelabuhan');
  const portNames = Object.keys(NUSASTAT_LAB.pelabuhan);

  if (labPilihPelabuhan && grafikPelabuhan) {
    labPilihPelabuhan.innerHTML = portNames.map(nama => `<option value="${nama}">${nama}</option>`).join('');

    function updatePelabuhan(namaPort) {
      const portData = NUSASTAT_LAB.pelabuhan[namaPort] || [];
      grafikPelabuhan.innerHTML = NUSASTAT_CHARTS.barChart(portData, { width: 800, height: 280 });
    }

    updatePelabuhan(portNames[0]);
    labPilihPelabuhan.addEventListener('change', (e) => {
      updatePelabuhan(e.target.value);
    });
  }
});
