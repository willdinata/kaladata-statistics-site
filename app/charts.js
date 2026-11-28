// Konvensi: Skrip klasik, menyediakan fungsi utilitas nomor Indonesia dan generator SVG chart via global NUSASTAT_CHARTS.

function fmtID(n, digits = 2) {
  if (typeof n !== 'number' || isNaN(n)) return String(n);
  return n.toLocaleString('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function barChart(data, opts = {}) {
  const width = opts.width || 600;
  const height = opts.height || 300;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const values = data.map(d => d.value !== undefined ? d.value : (d.nilai !== undefined ? d.nilai : d.populasi));
  const labels = data.map(d => d.label !== undefined ? d.label : (d.tahun !== undefined ? String(d.tahun) : (d.periode || d.nama)));

  const maxVal = Math.max(...values, 0);
  const minVal = Math.min(...values, 0);
  const range = maxVal - minVal || 1;

  const barWidth = Math.max(10, chartW / data.length - 12);

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" class="nusastat-svg-chart" width="100%" height="100%">`;
  
  // Grid lines & Y-axis labels
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const val = minVal + (range * i) / steps;
    const y = padding.top + chartH - (chartH * i) / steps;
    svg += `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" class="chart-grid" stroke="currentColor" stroke-opacity="0.15" stroke-dasharray="3,3" />`;
    svg += `<text x="${padding.left - 8}" y="${y + 4}" class="chart-axis-label" text-anchor="end" font-size="11" fill="currentColor">${fmtID(val, 1)}</text>`;
  }

  // Bars & X-axis labels
  data.forEach((d, i) => {
    const val = d.value !== undefined ? d.value : (d.nilai !== undefined ? d.nilai : d.populasi);
    const x = padding.left + (i * (chartW / data.length)) + ((chartW / data.length - barWidth) / 2);
    
    // Handle negative bars if any
    let barH = Math.abs(val / range) * chartH;
    let y = padding.top + chartH - barH;
    if (val < 0) {
      // If negative, position relative to zero line
      const zeroY = padding.top + chartH - ((0 - minVal) / range) * chartH;
      y = zeroY;
      barH = (Math.abs(val) / range) * chartH;
    }

    const label = labels[i];
    svg += `<rect x="${x}" y="${y}" width="${barWidth}" height="${barH}" rx="3" class="chart-bar" fill="currentColor" />`;
    svg += `<text x="${x + barWidth / 2}" y="${padding.top + chartH + 18}" class="chart-x-label" text-anchor="middle" font-size="11" fill="currentColor">${label}</text>`;
    svg += `<text x="${x + barWidth / 2}" y="${y - 6}" class="chart-value-label" text-anchor="middle" font-size="10" fill="currentColor">${fmtID(val, 2)}</text>`;
  });

  svg += `</svg>`;
  return svg;
}

function lineChart(series, opts = {}) {
  const width = opts.width || 600;
  const height = opts.height || 300;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const values = series.map(d => d.value !== undefined ? d.value : d.nilai);
  const labels = series.map(d => d.label !== undefined ? d.label : (d.tahun !== undefined ? String(d.tahun) : d.periode));

  const maxVal = Math.max(...values, 0);
  const minVal = Math.min(...values, 0);
  const range = maxVal - minVal || 1;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" class="nusastat-svg-chart" width="100%" height="100%">`;

  // Grid lines
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const val = minVal + (range * i) / steps;
    const y = padding.top + chartH - (chartH * i) / steps;
    svg += `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" class="chart-grid" stroke="currentColor" stroke-opacity="0.15" stroke-dasharray="3,3" />`;
    svg += `<text x="${padding.left - 8}" y="${y + 4}" class="chart-axis-label" text-anchor="end" font-size="11" fill="currentColor">${fmtID(val, 1)}</text>`;
  }

  // Points calculation
  const points = series.map((d, i) => {
    const val = d.value !== undefined ? d.value : d.nilai;
    const x = padding.left + (i / (series.length - 1 || 1)) * chartW;
    const y = padding.top + chartH - ((val - minVal) / range) * chartH;
    return { x, y, val, label: labels[i] };
  });

  const polylinePoints = points.map(p => `${p.x},${p.y}`).join(' ');
  svg += `<polyline fill="none" class="chart-line" stroke="currentColor" stroke-width="3" points="${polylinePoints}" />`;

  points.forEach(p => {
    svg += `<circle cx="${p.x}" cy="${p.y}" r="4" class="chart-point" fill="currentColor" />`;
    svg += `<text x="${p.x}" y="${p.y - 10}" class="chart-value-label" text-anchor="middle" font-size="10" fill="currentColor">${fmtID(p.val, 2)}</text>`;
    svg += `<text x="${p.x}" y="${padding.top + chartH + 18}" class="chart-x-label" text-anchor="middle" font-size="11" fill="currentColor">${p.label}</text>`;
  });

  svg += `</svg>`;
  return svg;
}

function hbarChart(data, opts = {}) {
  const width = opts.width || 600;
  const height = opts.height || 300;
  const padding = { top: 20, right: 40, bottom: 20, left: 120 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const values = data.map(d => d.value !== undefined ? d.value : (d.nilai !== undefined ? d.nilai : d.populasi));
  const labels = data.map(d => d.label !== undefined ? d.label : d.nama);

  const maxVal = Math.max(...values, 0);
  const barH = Math.max(12, chartH / data.length - 10);

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" class="nusastat-svg-chart" width="100%" height="100%">`;

  data.forEach((d, i) => {
    const val = d.value !== undefined ? d.value : (d.nilai !== undefined ? d.nilai : d.populasi);
    const y = padding.top + i * (chartH / data.length) + 5;
    const w = (val / (maxVal || 1)) * chartW;
    const label = labels[i];

    svg += `<text x="${padding.left - 10}" y="${y + barH / 2 + 4}" class="chart-y-label" text-anchor="end" font-size="11" fill="currentColor">${label}</text>`;
    svg += `<rect x="${padding.left}" y="${y}" width="${w}" height="${barH}" rx="3" class="chart-bar" fill="currentColor" />`;
    svg += `<text x="${padding.left + w + 8}" y="${y + barH / 2 + 4}" class="chart-value-label" text-anchor="start" font-size="10" fill="currentColor">${fmtID(val, 2)}</text>`;
  });

  svg += `</svg>`;
  return svg;
}

const NUSASTAT_CHARTS = { fmtID, barChart, lineChart, hbarChart };
