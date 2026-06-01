// 章節地圖頁邏輯

const escapeHtml = (str) =>
  String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

function renderMap() {
  const list = document.getElementById('chapterList');
  list.innerHTML = CHAPTERS.map(renderChapter).join('');
  attachAccordion();
  renderOverall();
  updateContinueLink();
}

// 找下一個未完成且有內容的小節，更新「繼續學習」連結
function updateContinueLink() {
  let target = null;
  for (const ch of CHAPTERS) {
    for (const l of ch.lessons) {
      if (l.steps && l.steps.length > 0 && !Progress.isLessonDone(l)) {
        target = l;
        break;
      }
    }
    if (target) break;
  }
  if (!target) target = CHAPTERS[0].lessons[0];
  const cta = document.querySelector('.cta');
  if (cta) cta.href = `lesson.html?lesson=${target.id}`;
}

function renderChapter(ch) {
  const prog = Progress.chapterProgress(ch);
  const pct = Math.round(prog.pct * 100);

  let stateClass = '';
  if (prog.done === prog.total && prog.total > 0) stateClass = 'done';
  else if (prog.done > 0) stateClass = 'active open';

  const lessonsHtml = ch.lessons.map((lesson, i) =>
    renderLessonCard(lesson, i + 1)
  ).join('');

  return `
    <div class="chapter ${stateClass}" data-chapter-id="${ch.id}">
      <div class="chapter-head">
        <div class="chapter-num">${stateClass === 'done' ? '✓' : ch.id}</div>
        <div class="chapter-meta">
          <div class="chapter-tag-row">
            <span>CH ${ch.number}</span>
            <span class="chapter-tag">${ch.tag}</span>
          </div>
          <div class="chapter-title">${escapeHtml(ch.title)}</div>
          <div class="chapter-subtitle">${escapeHtml(ch.subtitle)}</div>
        </div>
        <div class="chapter-progress">
          <span class="count">${prog.done} / ${prog.total}</span>
          <span class="time">~ ${ch.totalMin} 分鐘</span>
          <div class="mini-bar"><div style="width:${pct}%"></div></div>
        </div>
        <div class="chapter-caret">›</div>
      </div>
      <div class="lesson-grid">${lessonsHtml}</div>
    </div>
  `;
}

function renderLessonCard(lesson, num) {
  const done = Progress.isLessonDone(lesson);
  const isEmpty = !lesson.steps || lesson.steps.length === 0;
  const cls = [
    'lesson-card',
    done ? 'done' : '',
    isEmpty ? 'empty' : ''
  ].filter(Boolean).join(' ');

  const href = isEmpty ? '#' : `lesson.html?lesson=${lesson.id}`;
  const click = isEmpty
    ? `onclick="event.preventDefault(); alert('這節還沒寫好喔～ 先試試 1.1');"`
    : '';

  return `
    <a class="${cls}" href="${href}" ${click}>
      <div class="lesson-num">${done ? '✓' : num}</div>
      <div class="lesson-info">
        <div class="t">${escapeHtml(lesson.title)}</div>
        <div class="s">${escapeHtml(lesson.subtitle)}</div>
      </div>
      <div class="time-tag">~${lesson.timeMin}m</div>
      <div class="arrow">›</div>
    </a>
  `;
}

function attachAccordion() {
  document.querySelectorAll('.chapter-head').forEach(head => {
    head.addEventListener('click', () => {
      head.parentElement.classList.toggle('open');
    });
  });
}

function renderOverall() {
  const ov = Progress.overallProgress(CHAPTERS);
  const pct = Math.round(ov.pct * 100);
  document.getElementById('progressPct').textContent = `${pct}%`;
  document.getElementById('progressCount').textContent = `${ov.done} / ${ov.total}`;
  const ring = document.getElementById('progressRing');
  ring.style.background = `conic-gradient(var(--orange) ${pct}%, var(--border-soft) ${pct}%)`;
}

renderMap();
