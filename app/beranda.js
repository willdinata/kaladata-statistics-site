// NusaStat Beranda Controller
document.addEventListener('DOMContentLoaded', () => {
  if (typeof NUSASTAT_DATA === 'undefined' || typeof NUSASTAT_CHARTS === 'undefined') return;

  // 1. Indikator Utama (8 cards)
  const kartuContainer = document.getElementById('kartuIndikator');
  if (kartuContainer) {
    const p2024 = NUSASTAT_DATA.penduduk.proyeksi2024;
    const pdb2024 = NUSASTAT_DATA.pertumbuhanPdb.data.find(d => d.tahun === 2024) || NUSASTAT_DATA.pertumbuhanPdb.data[NUSASTAT_DATA.pertumbuhanPdb.data.length - 1];
    const inf2024 = NUSASTAT_DATA.inflasiDesember.data.find(d => d.tahun === 2024) || NUSASTAT_DATA.inflasiDesember.data[NUSASTAT_DATA.inflasiDesember.data.length - 1];
    const pkapita = NUSASTAT_DATA.pdbPerKapita2024;
    const kemiskinan = NUSASTAT_DATA.kemiskinan.data[NUSASTAT_DATA.kemiskinan.data.length - 1];
    const kemiskinanPenduduk = NUSASTAT_DATA.kemiskinan.pendudukMiskinSep2024;
    const pengangguran = NUSASTAT_DATA.pengangguranAgustus.data.find(d => d.tahun === 2024) || NUSASTAT_DATA.pengangguranAgustus.data[NUSASTAT_DATA.pengangguranAgustus.data.length - 1];
    const ipm = NUSASTAT_DATA.ipm.data.find(d => d.tahun === 2024) || NUSASTAT_DATA.ipm.data[NUSASTAT_DATA.ipm.data.length - 1];
    const gini = NUSASTAT_DATA.gini.giniSep2024;

    const cards = [
      {
        title: "Penduduk Pertengahan 2024",
        value: NUSASTAT_CHARTS.fmtID(p2024.nilai, 1) + " " + p2024.satuan,
        context: "Proyeksi resmi pertengahan tahun",
        chip: "BPS · 2024"
      },
      {
        title: "Pertumbuhan PDB 2024",
        value: NUSASTAT_CHARTS.fmtID(pdb2024.nilai, 2) + "%",
        context: "Pertumbuhan ekonomi tahunan (yoy)",
        chip: "BPS · 2024"
      },
      {
        title: "Inflasi Desember 2024",
        value: NUSASTAT_CHARTS.fmtID(inf2024.nilai, 2) + "%",
        context: "Inflasi tahun ke tahun (yoy)",
        chip: "BPS · 2024"
      },
      {
        title: "PDB per Kapita 2024",
        value: "Rp " + NUSASTAT_CHARTS.fmtID(pkapita.nilai, 1) + " " + pkapita.satuan,
        context: "Produk Domestik Bruto per kapita",
        chip: "BPS · 2024"
      },
      {
        title: "Kemiskinan Sep 2024",
        value: NUSASTAT_CHARTS.fmtID(kemiskinan.nilai, 2) + "%",
        context: kemiskinanPenduduk.nilai + " " + kemiskinanPenduduk.satuan + " penduduk miskin",
        chip: "BPS · 2024"
      },
      {
        title: "Pengangguran Agustus 2024",
        value: NUSASTAT_CHARTS.fmtID(pengangguran.nilai, 2) + "%",
        context: "Tingkat Pengangguran Terbuka (TPT)",
        chip: "BPS · 2024"
      },
      {
        title: "Indeks Pembangunan Manusia",
        value: NUSASTAT_CHARTS.fmtID(ipm.nilai, 2),
        context: "Capaian dimensi dasar kualitas hidup",
        chip: "BPS · 2024"
      },
      {
        title: "Rasio Gini Sep 2024",
        value: NUSASTAT_CHARTS.fmtID(gini.nilai, 3),
        context: "Tingkat ketimpangan pengeluaran",
        chip: "BPS · 2024"
      }
    ];

    kartuContainer.innerHTML = cards.map(c => `
      <div class="card">
        <h3>${c.title}</h3>
        <div class="stat-value">${c.value}</div>
        <div class="stat-note">${c.context}</div>
        <div class="chip">${c.chip}</div>
      </div>
    `).join('');
  }

  // 2. Grafik Pertumbuhan PDB (line chart)
  const grafikContainer = document.getElementById('grafikPdb');
  if (grafikContainer) {
    const series = NUSASTAT_DATA.pertumbuhanPdb.data.map(d => ({ label: String(d.tahun), value: d.nilai }));
    grafikContainer.innerHTML = NUSASTAT_CHARTS.lineChart(series, { width: 800, height: 320 });
  }
});
