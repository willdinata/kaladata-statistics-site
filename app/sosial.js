// KalaData Sosial & Kesejahteraan Controller
document.addEventListener('DOMContentLoaded', () => {
  if (typeof NUSASTAT_DATA === 'undefined' || typeof NUSASTAT_CHARTS === 'undefined') return;

  // 1. Stat cards
  const kartuSosial = document.getElementById('kartuSosial');
  if (kartuSosial) {
    const kemiskinanData = NUSASTAT_DATA.kemiskinan.data;
    const latestKemiskinan = kemiskinanData[kemiskinanData.length - 1];
    const pendudukMiskin = NUSASTAT_DATA.kemiskinan.pendudukMiskinSep2024;
    const gini = NUSASTAT_DATA.gini;
    const ipmData = NUSASTAT_DATA.ipm.data;
    const latestIpm = ipmData[ipmData.length - 1];
    const pengangguranData = NUSASTAT_DATA.pengangguranAgustus.data;
    const latestPengangguran = pengangguranData[pengangguranData.length - 1];

    const cards = [
      {
        title: "Tingkat Kemiskinan (" + latestKemiskinan.periode + ")",
        value: NUSASTAT_CHARTS.fmtID(latestKemiskinan.nilai, 2) + " %",
        context: "Jumlah penduduk miskin: " + NUSASTAT_CHARTS.fmtID(pendudukMiskin.nilai, 2) + " " + pendudukMiskin.satuan,
        chip: "BPS · " + latestKemiskinan.periode
      },
      {
        title: "Rasio Gini (" + gini.giniSep2024.periode + ")",
        value: NUSASTAT_CHARTS.fmtID(gini.giniSep2024.nilai, 3),
        context: "Periode sebelumnya (Mar 2024): " + NUSASTAT_CHARTS.fmtID(gini.giniMar2024.nilai, 3),
        chip: "BPS · " + gini.giniSep2024.periode
      },
      {
        title: "Indeks Pembangunan Manusia (" + latestIpm.tahun + ")",
        value: NUSASTAT_CHARTS.fmtID(latestIpm.nilai, 2) + " poin",
        context: "Cakupan dimensi kesehatan, pendidikan, & standar hidup",
        chip: "BPS · " + latestIpm.tahun
      },
      {
        title: "Tingkat Pengangguran (Agustus " + latestPengangguran.tahun + ")",
        value: NUSASTAT_CHARTS.fmtID(latestPengangguran.nilai, 2) + " %",
        context: "Tingkat pengangguran terbuka (TPT) nasional",
        chip: "BPS · Agu " + latestPengangguran.tahun
      }
    ];

    kartuSosial.innerHTML = cards.map(c => `
      <div class="card">
        <h3>${c.title}</h3>
        <div class="stat-value">${c.value}</div>
        <div class="stat-note">${c.context}</div>
        <div class="chip">${c.chip}</div>
      </div>
    `).join('');
  }

  // 2. Poverty trend line chart & table
  const grafikKemiskinan = document.getElementById('grafikKemiskinan');
  const tabelKemiskinan = document.getElementById('tabelKemiskinan');
  if (grafikKemiskinan) {
    const series = NUSASTAT_DATA.kemiskinan.data.map(d => ({
      label: d.periode,
      value: d.nilai
    }));
    grafikKemiskinan.innerHTML = NUSASTAT_CHARTS.lineChart(series, { width: 800, height: 300 });

    if (tabelKemiskinan) {
      const rows = NUSASTAT_DATA.kemiskinan.data.map(d => `<tr><td>${d.periode}</td><td>${NUSASTAT_CHARTS.fmtID(d.nilai, 2)}</td></tr>`).join('');
      tabelKemiskinan.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Periode</th>
              <th>Tingkat Kemiskinan (%)</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      `;
    }
  }

  // 3. IPM bar chart & table
  const grafikIpm = document.getElementById('grafikIpm');
  const tabelIpm = document.getElementById('tabelIpm');
  if (grafikIpm) {
    const series = NUSASTAT_DATA.ipm.data.map(d => ({
      label: String(d.tahun),
      value: d.nilai
    }));
    grafikIpm.innerHTML = NUSASTAT_CHARTS.barChart(series, { width: 800, height: 300 });

    if (tabelIpm) {
      const rows = NUSASTAT_DATA.ipm.data.map(d => `<tr><td>${d.tahun}</td><td>${NUSASTAT_CHARTS.fmtID(d.nilai, 2)}</td></tr>`).join('');
      tabelIpm.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Tahun</th>
              <th>IPM (poin)</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      `;
    }
  }
});
