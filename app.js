// DS & ML Problem Sets — App Logic
// Author: Alaric
// buildCard, renderAll, applyFilters, setAnswerMode, initFilters
// Depends on: problems.js, data.js (ALL_PROBLEMS, DIFF_LABELS, TRACK_LABELS)

// ── STATE ─────────────────────────────────────────────────────────────────────
let activeTrack = 'all';
let activeDiff  = 'all';
let answerMode  = false;   // global toggle: show all answers?

// ── DOM REFS ──────────────────────────────────────────────────────────────────
const grid        = document.getElementById('grid');
const emptyState  = document.getElementById('emptyState');
const totalCount  = document.getElementById('totalCount');
const visibleCount= document.getElementById('visibleCount');

// ── CARD BUILDER ─────────────────────────────────────────────────────────────
function buildCard(p, index) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.track = p.track;
  card.dataset.diff  = String(p.diff);
  card.dataset.id    = p.id;
  card.style.animationDelay = `${(index % 24) * 30}ms`;

  const fillPct = (p.diff / 5) * 100;

  card.innerHTML = `
    <div class="card-meta">
      <span class="card-track track-${p.track}">${TRACK_LABELS[p.track]}</span>
      <span class="diff-badge diff-${p.diff}">${DIFF_LABELS[p.diff]}</span>
    </div>

    <div>
      <div class="card-num">${p.id}</div>
      <div class="card-title">${p.title}</div>
    </div>

    <div class="card-body">${p.body.length > 160 ? p.body.slice(0,157)+'…' : p.body}</div>

    <div class="diff-meter">
      <span class="diff-meter-label">DIFFICULTY</span>
      <div class="diff-bar-track">
        <div class="diff-bar-fill" style="width:${fillPct}%"></div>
      </div>
      <span class="diff-meter-label">${p.diff}/5</span>
    </div>

    <div class="card-open-cue">Open full problem</div>
  `;

  // Entire card opens the modal
  card.addEventListener('click', () => openModal(p.id));

  return card;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ── RENDER ALL CARDS ──────────────────────────────────────────────────────────
function renderAll() {
  grid.innerHTML = '';
  ALL_PROBLEMS.forEach((p, i) => grid.appendChild(buildCard(p, i)));
  totalCount.textContent  = ALL_PROBLEMS.length;
  updateCounts();
}

// ── FILTER ────────────────────────────────────────────────────────────────────
function applyFilters() {
  const cards = grid.querySelectorAll('.card');
  let visible = 0;
  cards.forEach(card => {
    const trackOk = activeTrack === 'all' || card.dataset.track === activeTrack;
    const diffOk  = activeDiff  === 'all' || card.dataset.diff  === activeDiff;
    const show = trackOk && diffOk;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  emptyState.classList.toggle('visible', visible === 0);
  updateCounts();
}

function updateCounts() {
  const visible = grid.querySelectorAll('.card:not(.hidden)').length;
  if (visibleCount) visibleCount.textContent = visible;
}

// ── GLOBAL ANSWER KEY TOGGLE ──────────────────────────────────────────────────
function setAnswerMode(on) {
  // "Show all answers" now opens the first visible problem with answer pre-expanded
  const firstVisible = ALL_PROBLEMS.find(p => {
    const trackOk = activeTrack === 'all' || p.track === activeTrack;
    const diffOk  = activeDiff  === 'all' || String(p.diff) === activeDiff;
    return trackOk && diffOk;
  });
  if (firstVisible) {
    openModal(firstVisible.id);
    // Auto-expand answer after modal renders
    setTimeout(() => {
      const btn = document.getElementById('modalAnswerToggle');
      const box = document.getElementById('modalAnswerBox');
      if (btn && !box.classList.contains('visible')) {
        btn.click();
      }
    }, 80);
  }
}

// ── FILTER BUTTONS ────────────────────────────────────────────────────────────
function initFilters() {
  document.querySelectorAll('#trackFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#trackFilters .filter-btn')
        .forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTrack = btn.dataset.track;
      applyFilters();
    });
  });

  document.querySelectorAll('#diffFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#diffFilters .filter-btn')
        .forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDiff = btn.dataset.diff;
      applyFilters();
    });
  });

  const ansKeyBtn = document.getElementById('answerKeyBtn');
  if (ansKeyBtn) {
    ansKeyBtn.addEventListener('click', () => setAnswerMode(!answerMode));
  }
}

// ── INIT ──────────────────────────────────────────────────────────────────────
