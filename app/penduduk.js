// KalaData Penduduk Controller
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

  // 3. Province Explorer (<select id="pilihProvinsi">, <input id="cariProvinsi">, etc.)
  const selectProv = document.getElementById('pilihProvinsi');
  const cariProv = document.getElementById('cariProvinsi');
  const detailPanel = document.getElementById('detailProvinsi');
  const chartProvinsi = document.getElementById('chartProvinsi');
  const tabelProvinsi = document.getElementById('tabelProvinsi');

  const provs = NUSASTAT_PROVINSI.data;
  const national2020 = NUSASTAT_PROVINSI.totalNasional || NUSASTAT_DATA.penduduk.sensus2020.nilai;
  const wilayahList = [
    "Sumatera",
    "Jawa",
    "Bali dan Nusa Tenggara",
    "Kalimantan",
    "Sulawesi",
    "Maluku dan Papua"
  ];

  const sortedAll = [...provs].sort((a, b) => b.jiwa - a.jiwa);

  function getProvinceData(nama) {
    return provs.find(p => p.nama === nama);
  }

  function updateDetail(nama) {
    const p = getProvinceData(nama);
    if (!p) {
      if (detailPanel) {
        detailPanel.innerHTML = `<p>Tidak ada provinsi yang cocok dengan pencarian.</p>`;
      }
      return;
    }
    const share = (p.jiwa / national2020) * 100;
    const rank = sortedAll.findIndex(item => item.nama === p.nama) + 1;

    if (detailPanel) {
      detailPanel.innerHTML = `
        <h3>Rincian Provinsi: ${p.nama}</h3>
        <p><strong>Wilayah:</strong> ${p.wilayah}</p>
        <p><strong>Populasi Sensus 2020:</strong> ${NUSASTAT_CHARTS.fmtID(p.jiwa, 0)} jiwa (±${NUSASTAT_CHARTS.fmtID(p.jiwa / 1000000, 2)} juta)</p>
        <p><strong>Pangsa Nasional:</strong> ${NUSASTAT_CHARTS.fmtID(share, 2)}% (dihitung dari data SP2020)</p>
        <p><strong>Peringkat Nasional:</strong> ke-${rank} dari 34 provinsi</p>
        <div class="chip">${NUSASTAT_PROVINSI.sumber} · SP${NUSASTAT_PROVINSI.tahun}</div>
      `;
    }
  }

  function buildSelect(filteredProvs) {
    if (!selectProv) return;
    const currentVal = selectProv.value;

    if (filteredProvs) {
      const sortedFiltered = [...filteredProvs].sort((a, b) => b.jiwa - a.jiwa);
      selectProv.innerHTML = sortedFiltered.map(p => `<option value="${p.nama}">${p.nama}</option>`).join('');
    } else {
      let html = '';
      wilayahList.forEach(w => {
        const groupProvs = provs.filter(p => p.wilayah === w).sort((a, b) => b.jiwa - a.jiwa);
        if (groupProvs.length > 0) {
          html += `<optgroup label="${w}">`;
          groupProvs.forEach(p => {
            html += `<option value="${p.nama}">${p.nama}</option>`;
          });
          html += `</optgroup>`;
        }
      });
      selectProv.innerHTML = html;
    }

    const options = Array.from(selectProv.options);
    const exists = options.some(opt => opt.value === currentVal);
    if (exists && currentVal) {
      selectProv.value = currentVal;
    } else if (options.length > 0) {
      selectProv.selectedIndex = 0;
    }
  }

  if (selectProv && detailPanel) {
    buildSelect(null);
    if (Array.from(selectProv.options).some(opt => opt.value === "Jawa Barat")) {
      selectProv.value = "Jawa Barat";
    }
    updateDetail(selectProv.value);

    selectProv.addEventListener('change', (e) => {
      updateDetail(e.target.value);
    });

    if (cariProv) {
      cariProv.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query === "") {
          buildSelect(null);
        } else {
          const matches = provs.filter(p => p.nama.toLowerCase().includes(query));
          if (matches.length === 0) {
            detailPanel.innerHTML = `<p>Tidak ada provinsi yang cocok dengan pencarian.</p>`;
            selectProv.innerHTML = "";
            return;
          }
          buildSelect(matches);
        }
        updateDetail(selectProv.value);
      });
    }
  }

  if (chartProvinsi) {
    const top10 = sortedAll.slice(0, 10);
    const hbarData = top10.map(d => ({ label: d.nama, value: d.jiwa / 1000000 }));
    chartProvinsi.innerHTML = NUSASTAT_CHARTS.hbarChart(hbarData, { width: 800, height: 360 });
  }

  if (tabelProvinsi) {
    const rows = sortedAll.map((p, idx) => {
      const rank = idx + 1;
      const share = (p.jiwa / national2020) * 100;
      return `
        <tr>
          <td>${rank}</td>
          <td>${p.nama}</td>
          <td>${p.wilayah}</td>
          <td>${NUSASTAT_CHARTS.fmtID(p.jiwa, 0)}</td>
          <td>${NUSASTAT_CHARTS.fmtID(share, 2)}</td>
        </tr>
      `;
    }).join('');

    tabelProvinsi.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Peringkat</th>
              <th>Provinsi</th>
              <th>Wilayah</th>
              <th>Penduduk (jiwa)</th>
              <th>Pangsa (%)</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
      <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.75rem;">
        Pangsa dihitung dari total nasional SP2020 (270.203.917 jiwa). Papua dan Papua Barat memakai batas wilayah tahun 2020; empat provinsi baru hasil pemekaran tahun 2022 (Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya) belum tercakup dalam SP2020.
      </p>
    `;
  }
});
