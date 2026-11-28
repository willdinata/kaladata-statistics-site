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

  let svg = `<svg viewBox="0 0 ${width} ${height}" class="kaladata-svg-chart" width="100%" height="100%">`;
  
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

  const rawMin = Math.min(...values, 0);
  const rawMax = Math.max(...values, 0);
  
  let minVal, maxVal;
  if (opts.yMin !== undefined && opts.yMax !== undefined) {
    minVal = opts.yMin;
    maxVal = opts.yMax;
  } else {
    minVal = rawMin;
    maxVal = rawMax;
  }
  const range = maxVal - minVal || 1;

  let svg = `<svg viewBox="0 0 ${width} ${height}" class="kaladata-svg-chart" width="100%" height="100%">`;

  if (opts.axisNote) {
    svg += `<text x="${padding.left}" y="18" class="chart-axis-note" font-size="11" fill="currentColor">${opts.axisNote}</text>`;
  }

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

  const labelEvery = opts.labelEvery || 1;
  points.forEach((p, i) => {
    const isLast = i === points.length - 1;
    const showLabel = (i % labelEvery === 0) || isLast;

    if (showLabel) {
      svg += `<text x="${p.x}" y="${padding.top + chartH + 18}" class="chart-x-label" text-anchor="middle" font-size="11" fill="currentColor">${p.label}</text>`;
      svg += `<text x="${p.x}" y="${p.y - 10}" class="chart-value-label" text-anchor="middle" font-size="10" fill="currentColor">${fmtID(p.val, 2)}</text>`;
    }
    svg += `<circle cx="${p.x}" cy="${p.y}" r="4" class="chart-point" fill="currentColor" />`;
  });

  svg += `</svg>`;
  return svg;
}

function dualLineChart(labels, aValues, bValues, opts = {}) {
  const width = opts.width || 800;
  const height = opts.height || 320;
  const narrow = width < 560;
  const padding = { top: 35, right: 30, bottom: (narrow && opts.aLabel) ? 80 : 50, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const minVal = opts.yMin;
  const maxVal = opts.yMax;
  const range = maxVal - minVal || 1;

  let svg = `<svg viewBox="0 0 ${width} ${height}" class="kaladata-svg-chart" width="100%" height="100%">`;

  if (opts.axisNote) {
    svg += `<text x="${padding.left}" y="18" class="chart-axis-note" font-size="11" fill="currentColor">${opts.axisNote}</text>`;
  }

  // Grid lines
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const val = minVal + (range * i) / steps;
    const y = padding.top + chartH - (chartH * i) / steps;
    svg += `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" class="chart-grid" stroke="currentColor" stroke-opacity="0.15" stroke-dasharray="3,3" />`;
    svg += `<text x="${padding.left - 8}" y="${y + 4}" class="chart-axis-label" text-anchor="end" font-size="11" fill="currentColor">${fmtID(val, 1)}</text>`;
  }

  const n = labels.length;

  // Series A points
  const pointsA = aValues.map((val, i) => {
    const x = padding.left + (i / (n - 1 || 1)) * chartW;
    const y = padding.top + chartH - ((val - minVal) / range) * chartH;
    return { x, y, val, label: labels[i] };
  });

  // Series B points (filter non-null)
  const validB = [];
  bValues.forEach((val, i) => {
    if (val !== null && val !== undefined) {
      const x = padding.left + (i / (n - 1 || 1)) * chartW;
      const y = padding.top + chartH - ((val - minVal) / range) * chartH;
      validB.push({ x, y, val, label: labels[i], index: i });
    }
  });

  // Draw Series B (dashed, #1F2937, stroke-width 3, dasharray 7,5)
  if (validB.length > 0) {
    const polyB = validB.map(p => `${p.x},${p.y}`).join(' ');
    svg += `<polyline fill="none" stroke="#1F2937" stroke-width="3" stroke-dasharray="7,5" points="${polyB}" />`;
    validB.forEach(p => {
      svg += `<circle cx="${p.x}" cy="${p.y}" r="5" fill="#1F2937" />`;
      svg += `<text x="${p.x}" y="${p.y - 12}" class="chart-value-label" text-anchor="middle" font-size="10" fill="#1F2937" font-weight="600">${fmtID(p.val, 2)}</text>`;
    });
  }

  // Draw Series A (solid, #A6192E, stroke-width 3)
  const polyA = pointsA.map(p => `${p.x},${p.y}`).join(' ');
  svg += `<polyline fill="none" stroke="#A6192E" stroke-width="3" points="${polyA}" />`;

  const labelEvery = opts.labelEvery || 1;
  pointsA.forEach((p, i) => {
    const isLast = i === n - 1;
    const showLabel = (i % labelEvery === 0) || isLast;

    if (showLabel) {
      svg += `<text x="${p.x}" y="${padding.top + chartH + 18}" class="chart-x-label" text-anchor="middle" font-size="11" fill="currentColor">${p.label}</text>`;
      svg += `<text x="${p.x}" y="${p.y - 12}" class="chart-value-label" text-anchor="middle" font-size="10" fill="#A6192E" font-weight="600">${fmtID(p.val, 2)}</text>`;
    }
    svg += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#A6192E" />`;
  });

  // Legend placement
  if (opts.aLabel) {
    if (narrow) {
      svg += `
        <g transform="translate(${padding.left}, ${padding.top + chartH + 26})">
          <line x1="0" y1="8" x2="20" y2="8" stroke="#A6192E" stroke-width="3" />
          <circle cx="10" cy="8" r="3" fill="#A6192E" />
          <text x="28" y="12" font-size="11" fill="#1f2937">${opts.aLabel}</text>
          ${opts.bLabel ? `
          <line x1="0" y1="24" x2="20" y2="24" stroke="#1F2937" stroke-width="3" stroke-dasharray="7,5" />
          <circle cx="10" cy="24" r="4" fill="#1F2937" />
          <text x="28" y="28" font-size="11" fill="#1f2937">${opts.bLabel}</text>
          ` : ''}
        </g>
      `;
    } else {
      const legX = padding.left;
      const legY = 24;
      svg += `
        <g transform="translate(${legX}, ${legY})">
          <rect x="0" y="0" width="275" height="42" rx="4" fill="#ffffff" stroke="#e5e7eb" opacity="0.95" />
          <line x1="10" y1="14" x2="30" y2="14" stroke="#A6192E" stroke-width="3" />
          <circle cx="20" cy="14" r="3" fill="#A6192E" />
          <text x="38" y="18" font-size="11" fill="#1f2937">${opts.aLabel}</text>
          ${opts.bLabel ? `
          <line x1="10" y1="28" x2="30" y2="28" stroke="#1F2937" stroke-width="3" stroke-dasharray="7,5" />
          <circle cx="20" cy="28" r="4" fill="#1F2937" />
          <text x="38" y="32" font-size="11" fill="#1f2937">${opts.bLabel}</text>
          ` : ''}
        </g>
      `;
    }
  }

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

  let svg = `<svg viewBox="0 0 ${width} ${height}" class="kaladata-svg-chart" width="100%" height="100%">`;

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

const NUSASTAT_CHARTS = { fmtID, barChart, lineChart, hbarChart, dualLineChart };
