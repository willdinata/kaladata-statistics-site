// Konvensi: Semua skrip situs adalah skrip klasik yang dimuat dengan tag <script src> biasa dalam urutan tetap, berbagi objek global NUSASTAT_DATA.
const NUSASTAT_DATA = {
  sumberUtama: "Badan Pusat Statistik (BPS)",
  penduduk: {
    sumber: "BPS",
    sensus2010: { nilai: 237.64, satuan: "juta jiwa", tahun: 2010, label: "Sensus Penduduk 2010" },
    sensus2020: { nilai: 270.20, satuan: "juta jiwa", tahun: 2020, label: "Sensus Penduduk 2020" },
    proyeksi2024: { nilai: 281.6, satuan: "juta jiwa", tahun: 2024, label: "Proyeksi Penduduk 2024 (Pertengahan 2024)" }
  },
  pertumbuhanPdb: {
    sumber: "BPS",
    satuan: "% yoy",
    data: [
      { tahun: 2019, nilai: 5.02 },
      { tahun: 2020, nilai: -2.07 },
      { tahun: 2021, nilai: 3.70 },
      { tahun: 2022, nilai: 5.31 },
      { tahun: 2023, nilai: 5.05 },
      { tahun: 2024, nilai: 5.03 }
    ]
  },
  inflasiDesember: {
    sumber: "BPS",
    satuan: "% yoy",
    data: [
      { tahun: 2019, nilai: 2.72 },
      { tahun: 2020, nilai: 1.68 },
      { tahun: 2021, nilai: 1.87 },
      { tahun: 2022, nilai: 5.51 },
      { tahun: 2023, nilai: 2.61 },
      { tahun: 2024, nilai: 1.57 }
    ]
  },
  pdbPerKapita2024: {
    sumber: "BPS",
    tahun: 2024,
    nilai: 78.4,
    satuan: "juta rupiah"
  },
  kemiskinan: {
    sumber: "BPS",
    satuan: "%",
    data: [
      { periode: "Sep 2019", tahun: 2019, bulan: "September", nilai: 9.22 },
      { periode: "Mar 2020", tahun: 2020, bulan: "Maret", nilai: 9.78 },
      { periode: "Sep 2020", tahun: 2020, bulan: "September", nilai: 10.19 },
      { periode: "Mar 2021", tahun: 2021, bulan: "Maret", nilai: 10.14 },
      { periode: "Sep 2021", tahun: 2021, bulan: "September", nilai: 9.71 },
      { periode: "Mar 2022", tahun: 2022, bulan: "Maret", nilai: 9.54 },
      { periode: "Sep 2022", tahun: 2022, bulan: "September", nilai: 9.57 },
      { periode: "Mar 2023", tahun: 2023, bulan: "Maret", nilai: 9.36 },
      { periode: "Sep 2023", tahun: 2023, bulan: "September", nilai: 9.04 },
      { periode: "Mar 2024", tahun: 2024, bulan: "Maret", nilai: 9.03 },
      { periode: "Sep 2024", tahun: 2024, bulan: "September", nilai: 8.57 }
    ],
    pendudukMiskinSep2024: {
      nilai: 24.06,
      satuan: "juta jiwa",
      periode: "September 2024",
      sumber: "BPS"
    }
  },
  pengangguranAgustus: {
    sumber: "BPS",
    satuan: "%",
    data: [
      { tahun: 2019, nilai: 5.23 },
      { tahun: 2020, nilai: 7.07 },
      { tahun: 2021, nilai: 6.49 },
      { tahun: 2022, nilai: 5.86 },
      { tahun: 2023, nilai: 5.32 },
      { tahun: 2024, nilai: 4.91 }
    ]
  },
  ipm: {
    sumber: "BPS",
    satuan: "poin",
    data: [
      { tahun: 2020, nilai: 71.94 },
      { tahun: 2021, nilai: 72.29 },
      { tahun: 2022, nilai: 72.91 },
      { tahun: 2023, nilai: 73.55 },
      { tahun: 2024, nilai: 74.20 }
    ]
  },
  gini: {
    sumber: "BPS",
    satuan: "indeks",
    giniMar2024: { periode: "Maret 2024", nilai: 0.379 },
    giniSep2024: { periode: "September 2024", nilai: 0.381 }
  }
};
