// NusaStat Lab Statistik Eksperimental Controller
document.addEventListener('DOMContentLoaded', () => {
  if (typeof NUSASTAT_DATA === 'undefined' || typeof NUSASTAT_PROVINSI === 'undefined' || typeof NUSASTAT_LAB === 'undefined' || typeof NUSASTAT_CHARTS === 'undefined') return;

  // --- Modul 1: Small Area Estimation / Kerentanan ---
  const labPilihProvinsi = document.getElementById('labPilihProvinsi');
  const labDetailProvinsi = document.getElementById('labDetailProvinsi');
  const provs = NUSASTAT_PROVINSI.data;

  if (labPilihProvinsi && labDetailProvinsi) {
    const kerentananKeys = Object.keys(NUSASTAT_LAB.kerentanan);
    labPilihProvinsi.innerHTML = kerentananKeys.map(nama => `<option value="${nama}">${nama}</option>`).join('');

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
        <p><strong>Populasi Sensus 2020:</strong> ${NUSASTAT_CHARTS.fmtID(p.jiwa / 1000000, 2)} juta jiwa <span class="chip">${NUSASTAT_PROVINSI.sumber} · SP${NUSASTAT_PROVINSI.tahun}</span></p>
        <p><strong>Indeks kerentanan — estimasi eksperimental (model):</strong> ${NUSASTAT_CHARTS.fmtID(indeks, 1)} / 100</p>
        ${barVisual}
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;"><em>${kerentananData.catatan}</em></p>
      `;
    }

    updateLabProvinsi(kerentananKeys[0]);
    labPilihProvinsi.addEventListener('change', (e) => {
      updateLabProvinsi(e.target.value);
    });
  }

  // --- Modul 2: PDB Kilat dari Cahaya Malam ---
  const grafikKilat = document.getElementById('grafikKilat');
  const toggleResmi = document.getElementById('toggleResmi');
  const kilatReadout = document.getElementById('kilatReadout');
  let showResmi = true;

  function renderKilat() {
    if (!grafikKilat) return;
    const allKilat = NUSASTAT_LAB.pdbKilat;
    // Compute year-on-year growth for the last 12 months (Jan 25..Des 25): yoy[i] = (idx[i+12]/idx[i] - 1) * 100 for i in 0..11
    const labels = [];
    const yoyValues = [];
    for (let i = 0; i < 12; i++) {
      labels.push(allKilat[i + 12].label);
      const val = (allKilat[i + 12].value / allKilat[i].value - 1) * 100;
      yoyValues.push(Number(val.toFixed(2)));
    }

    const resmiData = NUSASTAT_LAB.pdbResmiTriwulanan.data;
    const resmiAligned = labels.map(lbl => {
      const found = resmiData.find(d => d.label === lbl);
      return found ? found.nilai : null;
    });

    const bLabel = showResmi ? "PDB Resmi Triwulanan (BPS)" : undefined;
    const bVals = showResmi ? resmiAligned : labels.map(() => null);

    const w = Math.max(340, Math.min(800, (grafikKilat.clientWidth || 800)));
    const h = Math.round(w * 0.42);

    const svg = NUSASTAT_CHARTS.dualLineChart(labels, yoyValues, bVals, {
      width: w,
      height: h,
      yMin: 4.5,
      yMax: 5.6,
      aLabel: "PDB Kilat (estimasi eksperimental)",
      bLabel: bLabel,
      axisNote: w < 500 ? "Sumbu-Y terpotong: 4,5–5,6%" : "Sumbu-Y terpotong: 4,5–5,6% (tidak mulai dari nol)",
      labelEvery: w < 500 ? 3 : 1
    });

    grafikKilat.innerHTML = svg;

    if (kilatReadout) {
      const lastYoy = yoyValues[yoyValues.length - 1];
      kilatReadout.textContent = `PDB Kilat Des 25: ${NUSASTAT_CHARTS.fmtID(lastYoy, 2)}% yoy (estimasi eksperimental) · PDB Resmi Tw IV 2025: 5,39% yoy (BPS)`;
    }
  }

  renderKilat();
  if (toggleResmi) {
    toggleResmi.classList.add('aktif');
    toggleResmi.textContent = "Sembunyikan Garis PDB Resmi (BPS)";
    toggleResmi.addEventListener('click', () => {
      showResmi = !showResmi;
      toggleResmi.classList.toggle('aktif', showResmi);
      toggleResmi.textContent = showResmi ? "Sembunyikan Garis PDB Resmi (BPS)" : "Tampilkan Garis PDB Resmi (BPS)";
      renderKilat();
    });
  }
  window.addEventListener('resize', () => { renderKilat(); });

  // --- Modul 3: Indeks Mobilitas & Wisata ---
  const labPilihAsal = document.getElementById('labPilihAsal');
  const grafikMobilitas = document.getElementById('grafikMobilitas');
  const mobilitasKeys = Object.keys(NUSASTAT_LAB.mobilitas);

  if (labPilihAsal && grafikMobilitas) {
    labPilihAsal.innerHTML = mobilitasKeys.map(nama => `<option value="${nama}">${nama}</option>`).join('');

    function updateMobilitas(asal) {
      const flows = NUSASTAT_LAB.mobilitas[asal] || [];
      const chartData = flows.map(f => ({ label: f.tujuan, value: f.bobot }));
      grafikMobilitas.innerHTML = NUSASTAT_CHARTS.hbarChart(chartData, { width: 800, height: 260 });
    }

    updateMobilitas(mobilitasKeys[0]);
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
    grafikScanner.innerHTML = NUSASTAT_CHARTS.lineChart(data, { width: 800, height: 300, labelEvery: 5 });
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
