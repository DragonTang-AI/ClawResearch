// ===== APP.JS =====

// ---- Tab switching ----
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + target).classList.add('active');
    if (target === 'radar') initRadar();
  });
});

// ---- Filter ----
let currentFilter = 'all';
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTable();
  });
});

// ---- Helpers ----
function scoreColor(val) {
  if (val >= 9) return '#10b981';
  if (val >= 7.5) return '#6366f1';
  if (val >= 6) return '#f59e0b';
  return '#ef4444';
}

function deployClass(deploy) {
  return 'deploy-' + deploy;
}

function statusClass(status) {
  return 'status-' + status;
}

// ---- TABLE ----
function renderTable() {
  const tbody = document.getElementById('tableBody');
  const filtered = currentFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.deploy === currentFilter);

  tbody.innerHTML = filtered.map(p => `
    <tr data-id="${p.id}" onclick="openModal('${p.id}')">
      <td class="sticky-col">
        <div class="prod-name">
          <div class="prod-emoji" style="background:${p.bgColor};">${p.emoji}</div>
          <div>
            <div class="prod-label">${p.name}</div>
            <div class="prod-vendor">${p.vendor}</div>
          </div>
        </div>
      </td>
      <td>
        <span>${p.vendor}</span>
        <a href="${p.url}" target="_blank" class="vendor-link" title="访问官网" onclick="event.stopPropagation()">🌐</a>
      </td>
      <td><span class="deploy-badge ${deployClass(p.deploy)}">${p.deployLabel}</span></td>
      <td style="max-width:160px;color:var(--text2);font-size:13px;">${p.positioning}</td>
      <td style="max-width:160px;color:var(--text2);font-size:13px;">${p.entry}</td>
      <td>
        <div class="tag-list">
          ${p.features.slice(0,2).map(f => `<span class="tag">${f.split('：')[0].split('：')[0].substring(0,10)}</span>`).join('')}
        </div>
      </td>
      <td style="max-width:180px;color:var(--text2);font-size:12px;line-height:1.5;">${p.security.substring(0,50)}…</td>
      <td style="max-width:160px;color:var(--text2);font-size:12px;">${p.audience}</td>
      <td>
        <div class="score-wrap">
          <div class="score-bar">
            <div class="score-fill" style="width:${p.overall * 10}%;background:${scoreColor(p.overall)};"></div>
          </div>
          <span class="score-num" style="color:${scoreColor(p.overall)};">${p.overall}</span>
        </div>
      </td>
    </tr>
  `).join('');
}

renderTable();

// ---- CARDS ----
function renderCards() {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="product-card" onclick="openModal('${p.id}')">
      <div class="card-header">
        <div class="card-emoji" style="background:${p.bgColor};">${p.emoji}</div>
        <div class="card-title">
          <h3>${p.name} <a href="${p.url}" target="_blank" class="card-url-link" title="访问官网" onclick="event.stopPropagation()">🌐</a></h3>
          <div class="vendor">${p.vendor}</div>
          <div class="positioning">${p.positioning}</div>
        </div>
        <span class="card-status ${statusClass(p.status)}">${p.statusLabel}</span>
      </div>
      <div class="card-body">
        <div class="card-section">
          <div class="card-section-label">核心定位</div>
          <p>${p.positioning} · <span style="color:var(--text3)">${p.entry}</span></p>
        </div>
        <div class="card-section">
          <div class="card-section-label">关键特色</div>
          <ul class="feature-list">
            ${p.features.slice(0,3).map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <div class="card-section">
          <div class="card-section-label">适用人群</div>
          <p>${p.audience}</p>
        </div>
        <div class="card-scores">
          <div class="mini-score">
            <div class="mini-score-label">易用性</div>
            <div class="mini-score-val" style="color:${scoreColor(p.scores.ease)}">${p.scores.ease}</div>
          </div>
          <div class="mini-score">
            <div class="mini-score-label">功能深度</div>
            <div class="mini-score-val" style="color:${scoreColor(p.scores.depth)}">${p.scores.depth}</div>
          </div>
          <div class="mini-score">
            <div class="mini-score-label">综合评分</div>
            <div class="mini-score-val" style="color:${scoreColor(p.overall)}">${p.overall}</div>
          </div>
        </div>
        <div class="card-tip">
          <div class="card-tip-label">💡 使用心得</div>
          <p>${p.experience}</p>
        </div>
      </div>
    </div>
  `).join('');
}

renderCards();

// ---- MODAL ----
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  const scoreKeys = ['ease', 'depth', 'security', 'ecosystem', 'enterprise', 'personal'];

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <div class="modal-emoji" style="background:${p.bgColor};">${p.emoji}</div>
      <div class="modal-title">
        <h2>${p.name} <a href="${p.url}" target="_blank" class="modal-url-link" title="访问官网">🌐</a></h2>
        <div class="modal-vendor">${p.vendor} · <span class="deploy-badge ${deployClass(p.deploy)}">${p.deployLabel}</span></div>
        <div class="modal-pos">${p.positioning}</div>
      </div>
    </div>

    <div class="modal-section">
      <h4>主要入口 / 载体</h4>
      <p>${p.entry}</p>
    </div>

    <div class="modal-section">
      <h4>关键特色功能</h4>
      <ul class="modal-features">
        ${p.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <h4>安全与权限机制</h4>
      <p>${p.security}</p>
    </div>

    <div class="modal-section">
      <h4>适用人群 / 场景</h4>
      <p>${p.audience}</p>
    </div>

    <div class="modal-section">
      <h4>六维能力评分</h4>
      <div class="modal-score-grid">
        ${scoreKeys.map(k => `
          <div class="modal-score-item">
            <div class="score-label">${SCORE_LABELS[k]}</div>
            <div class="score-value" style="color:${scoreColor(p.scores[k])}">${p.scores[k]}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="modal-section">
      <h4>使用心得</h4>
      <p style="line-height:1.8;">${p.experience}</p>
    </div>

    <div class="modal-tip">
      <div class="modal-tip-title">⚠️ 避坑提示</div>
      <p>${p.tip}</p>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
}

document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('modalOverlay').classList.remove('open');
});

document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.getElementById('modalOverlay').classList.remove('open');
});

// ---- RADAR ----
let selectedRadarIds = ['qclaw', 'wukong', 'arkclaw'];
let radarInitialized = false;

function initRadar() {
  if (radarInitialized) { drawRadar(); return; }
  radarInitialized = true;

  const selector = document.getElementById('radarSelector');
  selector.innerHTML = PRODUCTS.map(p => `
    <button class="radar-selector-btn ${selectedRadarIds.includes(p.id) ? 'active' : ''}"
            data-id="${p.id}" onclick="toggleRadar('${p.id}', this)">
      <div class="rbtn-emoji" style="background:${p.bgColor};">${p.emoji}</div>
      ${p.name}
    </button>
  `).join('');

  drawRadar();
}

function toggleRadar(id, btn) {
  const idx = selectedRadarIds.indexOf(id);
  if (idx >= 0) {
    if (selectedRadarIds.length <= 1) return; // keep at least 1
    selectedRadarIds.splice(idx, 1);
    btn.classList.remove('active');
  } else {
    if (selectedRadarIds.length >= 4) {
      // remove first
      const removed = selectedRadarIds.shift();
      document.querySelector(`.radar-selector-btn[data-id="${removed}"]`)?.classList.remove('active');
    }
    selectedRadarIds.push(id);
    btn.classList.add('active');
  }
  drawRadar();
}

function drawRadar() {
  const canvas = document.getElementById('radarCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const R = Math.min(W, H) * 0.38;
  const dims = ['ease', 'depth', 'security', 'ecosystem', 'enterprise', 'personal'];
  const dimLabels = ['易用性', '功能深度', '安全性', '生态整合', '企业适配', '个人体验'];
  const N = dims.length;

  ctx.clearRect(0, 0, W, H);

  // Background grid
  for (let level = 1; level <= 5; level++) {
    const r = R * level / 5;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (level === 5) {
      ctx.fillStyle = 'rgba(255,255,255,0.02)';
      ctx.fill();
    }
  }

  // Axis lines
  for (let i = 0; i < N; i++) {
    const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + R * Math.cos(angle), cy + R * Math.sin(angle));
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Axis labels
  ctx.font = '13px -apple-system, PingFang SC, sans-serif';
  ctx.fillStyle = 'rgba(148,163,184,0.9)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < N; i++) {
    const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
    const labelR = R + 28;
    const x = cx + labelR * Math.cos(angle);
    const y = cy + labelR * Math.sin(angle);
    ctx.fillText(dimLabels[i], x, y);
  }

  // Score level labels
  ctx.font = '10px -apple-system, PingFang SC, sans-serif';
  ctx.fillStyle = 'rgba(100,116,139,0.7)';
  for (let level = 2; level <= 10; level += 2) {
    const r = R * level / 10;
    ctx.fillText(level, cx + 4, cy - r + 4);
  }

  // Data polygons
  const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b'];
  const selected = PRODUCTS.filter(p => selectedRadarIds.includes(p.id));

  selected.forEach((p, pi) => {
    const color = colors[pi % colors.length];
    ctx.beginPath();
    dims.forEach((dim, i) => {
      const val = p.scores[dim] / 10;
      const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
      const x = cx + R * val * Math.cos(angle);
      const y = cy + R * val * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = color + '22';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dots
    dims.forEach((dim, i) => {
      const val = p.scores[dim] / 10;
      const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
      const x = cx + R * val * Math.cos(angle);
      const y = cy + R * val * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
  });

  // Legend
  const legend = document.getElementById('radarLegend');
  legend.innerHTML = selected.map((p, pi) => `
    <div class="radar-legend-item">
      <div class="radar-legend-dot" style="background:${colors[pi % colors.length]};"></div>
      ${p.emoji} ${p.name}
    </div>
  `).join('');
}
