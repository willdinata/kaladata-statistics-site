// NusaStat Penduduk Controller
document.addEventListener('DOMContentLoaded', () => {
  if (typeof NUSASTAT_DATA === 'undefined' || typeof NUSASTAT_PROVINSI === 'undefined' || typeof NUSASTAT_CHARTS === 'undefined') return;

  // 1. Stat cards for Sensus 2010, Sensus 2020, Proyeksi 2024
  const kartuPenduduk = document.getElementById('kartuPenduduk');
  if (kartuPenduduk) {
    const p2010 = NUSASTAT_DATA.penduduk.sensus2010;
    const p2020 = NUSASTAT_DATA.penduduk.sensus2020;
    const p2024 = NUSASTAT_DATA.penduduk.proyeksi2024;

    const cards = [
      {
        title: p2010.label,
        value: NUSASTAT_CHARTS.fmtID(p2010.nilai, 2) + " " + p2010.satuan,
        context: "Hasil pencacahan lengkap Sensus Penduduk 2010",
        chip: "BPS · 2010"
      },
      {
        title: p2020.label,
        value: NUSASTAT_CHARTS.fmtID(p2020.nilai, 2) + " " + p2020.satuan,
        context: "Hasil pencacahan lengkap Sensus Penduduk 2020",
        chip: "BPS · 2020"
      },
      {
        title: p2024.label,
        value: NUSASTAT_CHARTS.fmtID(p2024.nilai, 1) + " " + p2024.satuan,
        context: "Proyeksi penduduk pertengahan tahun",
        chip: "BPS · 2024"
      }
    ];

    kartuPenduduk.innerHTML = cards.map(c => `
      <div class="card">
        <h3>${c.title}</h3>
        <div class="stat-value">${c.value}</div>
        <div class="stat-note">${c.context}</div>
        <div class="chip">${c.chip}</div>
      </div>
    `).join('');
  }

  // 2. Bar chart of the three totals
  const chartTigaTotal = document.getElementById('chartTigaTotal');
  if (chartTigaTotal) {
    const chartData = [
      { label: "SP 2010", value: NUSASTAT_DATA.penduduk.sensus2010.nilai },
      { label: "SP 2020", value: NUSASTAT_DATA.penduduk.sensus2020.nilai },
      { label: "Proyeksi 2024", value: NUSASTAT_DATA.penduduk.proyeksi2024.nilai }
    ];
    chartTigaTotal.innerHTML = NUSASTAT_CHARTS.barChart(chartData, { width: 800, height: 300 });
  }

  // 3. Province Explorer (<select id="pilihProvinsi">)
  const selectProv = document.getElementById('pilihProvinsi');
  const detailPanel = document.getElementById('detailProvinsi');
  const chartProvinsi = document.getElementById('chartProvinsi');

  const provs = NUSASTAT_PROVINSI.data;
  const national2020 = NUSASTAT_DATA.penduduk.sensus2020.nilai;

  if (selectProv && detailPanel) {
    selectProv.innerHTML = provs.map((p, idx) => `<option value="${idx}">${p.nama}</option>`).join('');

    function updateDetail(idx) {
      const p = provs[idx];
      const share = (p.populasi / national2020) * 100;
      const sorted = [...provs].sort((a, b) => b.populasi - a.populasi);
      const rank = sorted.findIndex(item => item.nama === p.nama) + 1;

      detailPanel.innerHTML = `
        <h3>Rincian Provinsi: ${p.nama}</h3>
        <p><strong>Populasi Sensus 2020:</strong> ${NUSASTAT_CHARTS.fmtID(p.populasi, 2)} juta jiwa</p>
        <p><strong>Pangsa dari Total Nasional (270,20 juta):</strong> ${NUSASTAT_CHARTS.fmtID(share, 2)}%</p>
        <p><strong>Peringkat di 6 Provinsi Terbesar:</strong> Peringkat ke-${rank} dari 6</p>
        <div class="chip">${p.sumber} · ${p.tahun}</div>
      `;
    }

    updateDetail(0);
    selectProv.addEventListener('change', (e) => {
      updateDetail(parseInt(e.target.value, 10));
    });
  }

  if (chartProvinsi) {
    const hbarData = provs.map(d => ({ label: d.nama, value: d.populasi }));
    chartProvinsi.innerHTML = NUSASTAT_CHARTS.hbarChart(hbarData, { width: 800, height: 280 });
  }
});
