// KalaData Ekonomi Controller
document.addEventListener('DOMContentLoaded', () => {
  if (typeof NUSASTAT_DATA === 'undefined' || typeof NUSASTAT_CHARTS === 'undefined') return;

  // 1. PDB per kapita 2024 card & summary cards
  const kartuEkonomi = document.getElementById('kartuEkonomi');
  if (kartuEkonomi) {
    const pkapita = NUSASTAT_DATA.pdbPerKapita2024;
    const pdb2024 = NUSASTAT_DATA.pertumbuhanPdb.data.find(d => d.tahun === 2024) || NUSASTAT_DATA.pertumbuhanPdb.data[NUSASTAT_DATA.pertumbuhanPdb.data.length - 1];
    const inf2024 = NUSASTAT_DATA.inflasiDesember.data.find(d => d.tahun === 2024) || NUSASTAT_DATA.inflasiDesember.data[NUSASTAT_DATA.inflasiDesember.data.length - 1];

    kartuEkonomi.innerHTML = `
      <div class="card">
        <h3>PDB per Kapita 2024</h3>
        <div class="stat-value">Rp ${NUSASTAT_CHARTS.fmtID(pkapita.nilai, 1)} ${pkapita.satuan}</div>
        <div class="stat-note">Nilai PDB nominal dibagi jumlah penduduk</div>
        <div class="chip">BPS · 2024</div>
      </div>
      <div class="card">
        <h3>Pertumbuhan PDB 2024</h3>
        <div class="stat-value">${NUSASTAT_CHARTS.fmtID(pdb2024.nilai, 2)}%</div>
        <div class="stat-note">Pertumbuhan ekonomi tahunan (yoy)</div>
        <div class="chip">BPS · 2024</div>
      </div>
      <div class="card">
        <h3>Inflasi Desember 2024</h3>
        <div class="stat-value">${NUSASTAT_CHARTS.fmtID(inf2024.nilai, 2)}%</div>
        <div class="stat-note">Inflasi harga konsumen (yoy)</div>
        <div class="chip">BPS · 2024</div>
      </div>
    `;
  }

  // 2. Toggle buttons & interactive line chart
  const grafikContainer = document.getElementById('grafikEkonomi');
  const statReadout = document.getElementById('statReadout');
  const descParagraph = document.getElementById('descParagraph');
  const toggleButtons = document.querySelectorAll('.toggle-btn');

  const datasets = {
    pdb: {
      title: "Pertumbuhan PDB (% yoy)",
      series: NUSASTAT_DATA.pertumbuhanPdb.data.map(d => ({ label: String(d.tahun), value: d.nilai })),
      getReadout: () => {
        const latest = NUSASTAT_DATA.pertumbuhanPdb.data[NUSASTAT_DATA.pertumbuhanPdb.data.length - 1];
        return `Tahun ${latest.tahun}: ${NUSASTAT_CHARTS.fmtID(latest.nilai, 2)}%`;
      },
      desc: "Pertumbuhan Produk Domestik Bruto (PDB) mengukur seberapa cepat ekonomi suatu negara berkembang dari waktu ke waktu, mencerminkan peningkatan produksi barang dan jasa."
    },
    inflasi: {
      title: "Inflasi Desember (% yoy)",
      series: NUSASTAT_DATA.inflasiDesember.data.map(d => ({ label: String(d.tahun), value: d.nilai })),
      getReadout: () => {
        const latest = NUSASTAT_DATA.inflasiDesember.data[NUSASTAT_DATA.inflasiDesember.data.length - 1];
        return `Desember ${latest.tahun}: ${NUSASTAT_CHARTS.fmtID(latest.nilai, 2)}%`;
      },
      desc: "Inflasi mencatat tingkat perubahan harga rata-rata dari sekelompok barang dan jasa yang dikonsumsi rumah tangga dalam periode tertentu."
    },
    pengangguran: {
      title: "Pengangguran Agustus (%)",
      series: NUSASTAT_DATA.pengangguranAgustus.data.map(d => ({ label: String(d.tahun), value: d.nilai })),
      getReadout: () => {
        const latest = NUSASTAT_DATA.pengangguranAgustus.data[NUSASTAT_DATA.pengangguranAgustus.data.length - 1];
        return `Agustus ${latest.tahun}: ${NUSASTAT_CHARTS.fmtID(latest.nilai, 2)}%`;
      },
      desc: "Tingkat Pengangguran Terbuka (TPT) mengukur persentase angkatan kerja yang tidak bekerja dan sedang aktif mencari pekerjaan."
    }
  };

  function renderDataset(key) {
    const ds = datasets[key];
    if (!ds || !grafikContainer) return;
    grafikContainer.innerHTML = NUSASTAT_CHARTS.lineChart(ds.series, { width: 800, height: 320 });
    if (statReadout) statReadout.textContent = ds.getReadout();
    if (descParagraph) descParagraph.textContent = ds.desc;

    const tabelEkonomi = document.getElementById('tabelEkonomi');
    if (tabelEkonomi) {
      let rowsHTML = ds.series.map(d => `<tr><td>${d.label}</td><td>${NUSASTAT_CHARTS.fmtID(d.value, 2)}</td></tr>`).join('');
      tabelEkonomi.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Tahun</th>
              <th>${ds.title}</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHTML}
          </tbody>
        </table>
      `;
    }
  }

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleButtons.forEach(b => b.classList.remove('aktif'));
      btn.classList.add('aktif');
      const targetKey = btn.getAttribute('data-target');
      renderDataset(targetKey);
    });
  });

  renderDataset('pdb');
});
