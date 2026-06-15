// DS & ML Problem Sets — Modal Overlay
// Author: Alaric
// openModal, renderModal, closeModal, initModal
// Keyboard: Escape=close, ←→=prev/next, H=hint, A=answer
// Depends on: data.js, app.js (activeTrack, activeDiff, ALL_PROBLEMS)

// ── MODAL STATE ────────────────────────────────────────────────────────────
let modalVisibleList = [];   // current filtered problem list
let modalIndex       = -1;   // index into modalVisibleList

// ── OPEN MODAL ─────────────────────────────────────────────────────────────
function openModal(problemId) {
  // Build list of currently visible problems (respects active filters)
  modalVisibleList = ALL_PROBLEMS.filter(p => {
    const trackOk = activeTrack === 'all' || p.track === activeTrack;
    const diffOk  = activeDiff  === 'all' || String(p.diff) === activeDiff;
    return trackOk && diffOk;
  });

  modalIndex = modalVisibleList.findIndex(p => p.id === problemId);
  if (modalIndex === -1) return;

  renderModal();
  document.getElementById('modalBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ── RENDER CURRENT MODAL CONTENT ───────────────────────────────────────────
function renderModal() {
  const p = modalVisibleList[modalIndex];
  if (!p) return;

  // Reset scroll
  document.querySelector('.modal-body').scrollTop = 0;

  // Header
  document.getElementById('modalId').textContent    = p.id;
  document.getElementById('modalTitle').textContent = p.title;

  const trackEl = document.getElementById('modalTrack');
  trackEl.textContent  = TRACK_LABELS[p.track];
  trackEl.className    = `card-track track-${p.track}`;

  const diffEl = document.getElementById('modalDiff');
  diffEl.textContent = DIFF_LABELS[p.diff];
  diffEl.className   = `diff-badge diff-${p.diff}`;

  // Body
  document.getElementById('modalBody').textContent = p.body;

  // Difficulty bar
  document.getElementById('modalDiffBar').style.width = `${(p.diff/5)*100}%`;
  document.getElementById('modalDiffNum').textContent  = `${p.diff} / 5`;

  // Hint
  const hintSection = document.getElementById('modalHintSection');
  const hintToggle  = document.getElementById('modalHintToggle');
  const hintBox     = document.getElementById('modalHintBox');
  hintBox.classList.remove('visible');
  hintToggle.classList.remove('open');

  if (p.hint) {
    hintSection.style.display = 'block';
    hintBox.textContent = p.hint;
  } else {
    hintSection.style.display = 'none';
  }

  // Answer key — always collapsed when opening new question
  const answerToggle = document.getElementById('modalAnswerToggle');
  const answerBox    = document.getElementById('modalAnswerBox');
  answerToggle.classList.remove('open');
  answerBox.classList.remove('visible');
  document.getElementById('modalAnswerPre').textContent = p.answer;

  // Navigation
  const total = modalVisibleList.length;
  document.getElementById('modalNavInfo').textContent =
    `${modalIndex + 1} of ${total}`;
  const nextP = modalVisibleList[modalIndex + 1];
  document.getElementById('modalNavTitle').textContent =
    nextP ? `Up next: ${nextP.title}` : 'Last problem in this view';

  document.getElementById('modalPrev').disabled = modalIndex === 0;
  document.getElementById('modalNext').disabled = modalIndex === total - 1;
}

// ── CLOSE MODAL ────────────────────────────────────────────────────────────
function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}

// ── WIRE UP MODAL CONTROLS ─────────────────────────────────────────────────
function initModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);

  document.getElementById('modalBackdrop').addEventListener('click', e => {
    if (e.target === document.getElementById('modalBackdrop')) closeModal();
  });

  document.getElementById('modalPrev').addEventListener('click', () => {
    if (modalIndex > 0) { modalIndex--; renderModal(); }
  });

  document.getElementById('modalNext').addEventListener('click', () => {
    if (modalIndex < modalVisibleList.length - 1) { modalIndex++; renderModal(); }
  });

  // Hint toggle
  document.getElementById('modalHintToggle').addEventListener('click', () => {
    const btn = document.getElementById('modalHintToggle');
    const box = document.getElementById('modalHintBox');
    const open = box.classList.toggle('visible');
    btn.classList.toggle('open', open);
  });

  // Answer key toggle
  document.getElementById('modalAnswerToggle').addEventListener('click', () => {
    const btn = document.getElementById('modalAnswerToggle');
    const box = document.getElementById('modalAnswerBox');
    const open = box.classList.toggle('visible');
    btn.classList.toggle('open', open);
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    const isOpen = document.getElementById('modalBackdrop').classList.contains('open');
    if (!isOpen) return;
    if (e.key === 'Escape')      closeModal();
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (modalIndex < modalVisibleList.length - 1) { modalIndex++; renderModal(); }
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (modalIndex > 0) { modalIndex--; renderModal(); }
    }
    if (e.key === 'h' || e.key === 'H') {
      document.getElementById('modalHintToggle').click();
    }
    if (e.key === 'a' || e.key === 'A') {
      document.getElementById('modalAnswerToggle').click();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  initFilters();
  initModal();
});
