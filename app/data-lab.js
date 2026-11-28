// Konvensi: Skrip klasik, berbagi objek global NUSASTAT_LAB untuk data statistik eksperimental / model.
const NUSASTAT_LAB = {
  sumberModel: "Estimasi Eksperimental NusaStat Lab (Model AI & Satelit)",
  catatan: "Seluruh data dalam lab ini merupakan hasil pemodelan eksperimental (nowcasting, small area estimation, mobile positioning, dan scanner data), bukan publikasi resmi BPS.",
  
  pdbKilat: [
    { label: "Jan 24", value: 100.0 },
    { label: "Feb 24", value: 100.3 },
    { label: "Mar 24", value: 100.9 },
    { label: "Apr 24", value: 101.3 },
    { label: "Mei 24", value: 101.8 },
    { label: "Jun 24", value: 102.2 },
    { label: "Jul 24", value: 102.7 },
    { label: "Agu 24", value: 103.1 },
    { label: "Sep 24", value: 103.5 },
    { label: "Okt 24", value: 103.9 },
    { label: "Nov 24", value: 104.4 },
    { label: "Des 24", value: 105.0 },
    { label: "Jan 25", value: 105.1 },
    { label: "Feb 25", value: 105.4 },
    { label: "Mar 25", value: 105.9 },
    { label: "Apr 25", value: 106.3 },
    { label: "Mei 25", value: 106.9 },
    { label: "Jun 25", value: 107.4 },
    { label: "Jul 25", value: 107.9 },
    { label: "Agu 25", value: 108.4 },
    { label: "Sep 25", value: 108.8 },
    { label: "Okt 25", value: 109.3 },
    { label: "Nov 25", value: 109.8 },
    { label: "Des 25", value: 110.4 }
  ],

  pdbResmiTriwulanan: {
    sumber: "BPS",
    satuan: "% yoy",
    data: [
      { label: "Mar 25", nilai: 4.87 },
      { label: "Jun 25", nilai: 5.12 },
      { label: "Sep 25", nilai: 5.04 },
      { label: "Des 25", nilai: 5.39 }
    ]
  },

  inflasiScanner: Array.from({ length: 30 }, (_, i) => {
    const hari = i + 1;
    const beras = Number((100 + (i * 0.05) + Math.sin(i * 0.4) * 0.4).toFixed(2));
    const minyakGoreng = Number((100 + (i * 0.1) + Math.cos(i * 0.3) * 0.8).toFixed(2));
    const cabaiMerah = Number((100 + Math.sin(i * 0.8) * 8 + (i * 0.05)).toFixed(2));
    return { hari, beras, minyakGoreng, cabaiMerah };
  }),

  mobilitas: {
    "Jawa Barat": [
      { tujuan: "DKI Jakarta", bobot: 95 },
      { tujuan: "Banten", bobot: 78 },
      { tujuan: "Jawa Tengah", bobot: 65 },
      { tujuan: "Jawa Timur", bobot: 45 },
      { tujuan: "Sumatera Utara", bobot: 25 }
    ],
    "Jawa Timur": [
      { tujuan: "Jawa Tengah", bobot: 70 },
      { tujuan: "DKI Jakarta", bobot: 62 },
      { tujuan: "Jawa Barat", bobot: 40 },
      { tujuan: "Banten", bobot: 30 },
      { tujuan: "Sumatera Utara", bobot: 20 }
    ],
    "Jawa Tengah": [
      { tujuan: "Jawa Timur", bobot: 72 },
      { tujuan: "Jawa Barat", bobot: 68 },
      { tujuan: "DKI Jakarta", bobot: 85 },
      { tujuan: "Banten", bobot: 35 },
      { tujuan: "Sumatera Utara", bobot: 18 }
    ],
    "Sumatera Utara": [
      { tujuan: "DKI Jakarta", bobot: 60 },
      { tujuan: "Jawa Barat", bobot: 35 },
      { tujuan: "Jawa Timur", bobot: 25 },
      { tujuan: "Jawa Tengah", bobot: 20 },
      { tujuan: "Banten", bobot: 15 }
    ],
    "Banten": [
      { tujuan: "DKI Jakarta", bobot: 98 },
      { tujuan: "Jawa Barat", bobot: 85 },
      { tujuan: "Jawa Tengah", bobot: 40 },
      { tujuan: "Jawa Timur", bobot: 30 },
      { tujuan: "Sumatera Utara", bobot: 15 }
    ],
    "DKI Jakarta": [
      { tujuan: "Jawa Barat", bobot: 96 },
      { tujuan: "Banten", bobot: 92 },
      { tujuan: "Jawa Tengah", bobot: 70 },
      { tujuan: "Jawa Timur", bobot: 50 },
      { tujuan: "Sumatera Utara", bobot: 30 }
    ]
  },

  pelabuhan: {
    "Tanjung Priok": [
      { label: "Jan 25", value: 100.0 }, { label: "Feb 25", value: 102.3 },
      { label: "Mar 25", value: 105.1 }, { label: "Apr 25", value: 107.8 },
      { label: "Mei 25", value: 110.5 }, { label: "Jun 25", value: 113.2 },
      { label: "Jul 25", value: 116.0 }, { label: "Agu 25", value: 119.1 },
      { label: "Sep 25", value: 121.8 }, { label: "Okt 25", value: 124.5 },
      { label: "Nov 25", value: 127.4 }, { label: "Des 25", value: 130.5 }
    ],
    "Tanjung Perak": [
      { label: "Jan 25", value: 100.0 }, { label: "Feb 25", value: 101.5 },
      { label: "Mar 25", value: 103.2 }, { label: "Apr 25", value: 105.0 },
      { label: "Mei 25", value: 106.8 }, { label: "Jun 25", value: 108.5 },
      { label: "Jul 25", value: 110.3 }, { label: "Agu 25", value: 112.1 },
      { label: "Sep 25", value: 114.0 }, { label: "Okt 25", value: 115.8 },
      { label: "Nov 25", value: 117.7 }, { label: "Des 25", value: 119.5 }
    ],
    "Belawan": [
      { label: "Jan 25", value: 100.0 }, { label: "Feb 25", value: 101.2 },
      { label: "Mar 25", value: 102.8 }, { label: "Apr 25", value: 104.1 },
      { label: "Mei 25", value: 105.5 }, { label: "Jun 25", value: 107.0 },
      { label: "Jul 25", value: 108.4 }, { label: "Agu 25", value: 109.8 },
      { label: "Sep 25", value: 111.2 }, { label: "Okt 25", value: 112.6 },
      { label: "Nov 25", value: 114.1 }, { label: "Des 25", value: 115.5 }
    ],
    "Makassar": [
      { label: "Jan 25", value: 100.0 }, { label: "Feb 25", value: 100.8 },
      { label: "Mar 25", value: 101.9 }, { label: "Apr 25", value: 103.0 },
      { label: "Mei 25", value: 104.2 }, { label: "Jun 25", value: 105.3 },
      { label: "Jul 25", value: 106.5 }, { label: "Agu 25", value: 107.6 },
      { label: "Sep 25", value: 108.8 }, { label: "Okt 25", value: 110.0 },
      { label: "Nov 25", value: 111.2 }, { label: "Des 25", value: 112.4 }
    ],
    "Bitung": [
      { label: "Jan 25", value: 100.0 }, { label: "Feb 25", value: 100.3 },
      { label: "Mar 25", value: 100.7 }, { label: "Apr 25", value: 101.1 },
      { label: "Mei 25", value: 101.5 }, { label: "Jun 25", value: 101.8 },
      { label: "Jul 25", value: 102.2 }, { label: "Agu 25", value: 102.6 },
      { label: "Sep 25", value: 103.0 }, { label: "Okt 25", value: 103.4 },
      { label: "Nov 25", value: 103.8 }, { label: "Des 25", value: 104.2 }
    ]
  },

  kerentanan: {
    "Jawa Barat": { indeksKerentanan: 34.5, catatan: "Indeks kerentanan — estimasi eksperimental (model), bukan tingkat kemiskinan resmi." },
    "Jawa Timur": { indeksKerentanan: 38.2, catatan: "Indeks kerentanan — estimasi eksperimental (model), bukan tingkat kemiskinan resmi." },
    "Jawa Tengah": { indeksKerentanan: 41.6, catatan: "Indeks kerentanan — estimasi eksperimental (model), bukan tingkat kemiskinan resmi." },
    "Sumatera Utara": { indeksKerentanan: 36.8, catatan: "Indeks kerentanan — estimasi eksperimental (model), bukan tingkat kemiskinan resmi." },
    "Banten": { indeksKerentanan: 31.0, catatan: "Indeks kerentanan — estimasi eksperimental (model), bukan tingkat kemiskinan resmi." },
    "DKI Jakarta": { indeksKerentanan: 18.4, catatan: "Indeks kerentanan — estimasi eksperimental (model), bukan tingkat kemiskinan resmi." }
  }
};
