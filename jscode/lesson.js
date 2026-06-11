// 內文頁邏輯：步驟導航 + 4 種步驟類型 + 進度儲存

const escapeHtml = (str) =>
  String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

// 把 markdown 風格的 `code` 跟 **bold** 轉成 HTML
function fmt(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

// 從 URL 找到當前小節
function getCurrentLesson() {
  const lessonId = new URLSearchParams(location.search).get('lesson') || '1.1';
  for (const ch of CHAPTERS) {
    const idx = ch.lessons.findIndex(l => l.id === lessonId);
    if (idx >= 0) {
      return { chapter: ch, lesson: ch.lessons[idx], lessonIdx: idx };
    }
  }
  return null;
}

// 狀態
const state = {
  chapter: null,
  lesson: null,
  lessonIdx: 0,
  stepIdx: 0,
  stepCompleted: false   // 本步驟有沒有達成完成條件
};

function init() {
  const found = getCurrentLesson();
  if (!found) {
    document.getElementById('lessonContent').innerHTML =
      '<p>找不到這個小節，回 <a href="map.html">章節地圖</a> 看看。</p>';
    return;
  }
  state.chapter = found.chapter;
  state.lesson = found.lesson;
  state.lessonIdx = found.lessonIdx;

  if (!state.lesson.steps || state.lesson.steps.length === 0) {
    document.getElementById('lessonContent').innerHTML = `
      <h1>${escapeHtml(state.lesson.title)}</h1>
      <p class="subheading">${escapeHtml(state.lesson.subtitle)}</p>
      <p style="margin-top:32px;color:var(--text-muted)">這節的內容還沒寫好。先回 <a href="map.html">章節地圖</a> 試試 1.1。</p>
    `;
    document.getElementById('continueBtn').style.display = 'none';
    renderBreadcrumb();
    return;
  }

  renderTopbar();
  renderSidebar();
  renderStep();

  document.getElementById('continueBtn').addEventListener('click', onContinue);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.target.matches('input, textarea')) {
      if (!document.getElementById('continueBtn').disabled) onContinue();
    }
  });
}

function renderTopbar() {
  renderBreadcrumb();
  document.getElementById('stepProgress').innerHTML =
    `<span>~${state.lesson.timeMin}m</span><span>${state.stepIdx + 1}/${state.lesson.steps.length}</span>`;
  const pct = ((state.stepIdx) / state.lesson.steps.length) * 100;
  document.getElementById('progressBarFill').style.width = `${pct}%`;
  document.getElementById('continueLink').href = `lesson.html?lesson=${state.lesson.id}`;
}

function renderBreadcrumb() {
  document.getElementById('breadcrumb').innerHTML =
    `<span class="ch">CH${state.chapter.number}·${state.lesson.id}</span> ${escapeHtml(state.lesson.title)}`;
}

function renderSidebar() {
  const sidebar = document.getElementById('lessonSidebar');
  const chProgress = Progress.chapterProgress(state.chapter);
  const chPct = Math.round(chProgress.pct * 100);

  // 本節步驟
  const stepsHtml = state.lesson.steps.map((step, i) => {
    const done = Progress.isStepDone(state.lesson.id, i);
    const current = i === state.stepIdx;
    const cls = ['step-item', current ? 'current' : '', done && !current ? 'done' : ''].filter(Boolean).join(' ');
    const bullet = done && !current ? '✓' : (i + 1);
    return `
      <div class="${cls}" data-step="${i}" tabindex="0">
        <span class="step-bullet">${bullet}</span>
        <span class="step-text">${escapeHtml(step.label)}</span>
      </div>
    `;
  }).join('');

  // 本章其他課（含狀態指示）
  const otherLessonsHtml = state.chapter.lessons.map(l => {
    const isCurrent = l.id === state.lesson.id;
    const isDone = Progress.isLessonDone(l);
    const isEmpty = !l.steps || l.steps.length === 0;
    const cls = ['other-lesson',
      isCurrent ? 'current' : '',
      isDone ? 'done' : '',
      isEmpty ? 'empty' : ''
    ].filter(Boolean).join(' ');
    let statusIcon = '';
    if (isDone) statusIcon = '<span class="ol-status ol-done">✓</span>';
    else if (isCurrent) statusIcon = '<span class="ol-status ol-current">●</span>';
    else if (isEmpty) statusIcon = '<span class="ol-status ol-empty">·</span>';
    else statusIcon = '<span class="ol-status ol-todo"></span>';

    const href = isEmpty ? '#' : `lesson.html?lesson=${l.id}`;
    return `
      <a class="${cls}" href="${href}" data-empty="${isEmpty ? '1' : '0'}">
        ${statusIcon}
        <span class="ol-num">${l.id}</span>
        <span class="ol-title">${escapeHtml(l.title)}</span>
      </a>
    `;
  }).join('');

  sidebar.innerHTML = `
    <div class="ch-context">
      <div class="ch-context-num">第 ${state.chapter.id} 章 · ${state.chapter.tag}</div>
      <div class="ch-context-title">${escapeHtml(state.chapter.title)}</div>
      <div class="ch-context-progress">
        <span class="ch-context-count">${chProgress.done} / ${chProgress.total} 課</span>
        <div class="mini-bar"><div style="width:${chPct}%"></div></div>
      </div>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-title">本節步驟</div>
      <div class="step-list">${stepsHtml}</div>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-title sidebar-toggle">本章目錄</div>
      <div class="other-lessons">${otherLessonsHtml}</div>
    </div>
  `;

  // 步驟點擊
  sidebar.querySelectorAll('.step-item').forEach(el => {
    const goto = () => goToStep(parseInt(el.dataset.step, 10));
    el.addEventListener('click', goto);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goto(); }
    });
  });

  // 空小節阻擋
  sidebar.querySelectorAll('.other-lesson[data-empty="1"]').forEach(el => {
    el.addEventListener('click', (e) => e.preventDefault());
  });

  // 手機版預設摺疊「本章目錄」
  const toggle = sidebar.querySelector('.sidebar-toggle');
  const others = sidebar.querySelector('.other-lessons');
  if (toggle && others) {
    const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
    if (isMobile()) {
      toggle.classList.add('collapsed');
      others.classList.add('collapsed');
    }
    toggle.addEventListener('click', () => {
      if (!isMobile()) return;
      toggle.classList.toggle('collapsed');
      others.classList.toggle('collapsed');
    });
  }
}

function renderStep() {
  state.stepCompleted = Progress.isStepDone(state.lesson.id, state.stepIdx);
  const step = state.lesson.steps[state.stepIdx];
  const stepNum = String(state.stepIdx + 1).padStart(2, '0');
  let body = '';

  if (step.type === 'read') {
    body = renderRead(step);
    state.stepCompleted = true;  // 讀一讀類型一進入就算完成
  } else if (step.type === 'practice') {
    body = renderPractice(step);
  } else if (step.type === 'fillBlank') {
    body = renderFillBlank(step);
  } else if (step.type === 'quiz') {
    body = renderQuiz(step);
  } else if (step.type === 'readCode') {
    body = renderReadCode(step);
    state.stepCompleted = true;  // 閱讀類型一進入就算完成
  } else if (step.type === 'challenge') {
    body = renderChallenge(step);
  }

  document.getElementById('lessonContent').innerHTML = `
    <div class="step-label">${stepNum}・${escapeHtml(step.label)}</div>
    ${body}
  `;

  // 對應步驟類型做後置綁定
  if (step.type === 'practice') attachPractice(step);
  if (step.type === 'fillBlank') attachFillBlank(step);
  if (step.type === 'quiz') attachQuiz(step);
  if (step.type === 'readCode') attachReadCode(step);
  if (step.type === 'challenge') attachChallenge(step);

  updateContinueButton();
  renderTopbar();
}

/* ---------- 4 種步驟類型 ---------- */

function renderRead(step) {
  const paragraphs = (step.paragraphs || []).map(p => `<p>${fmt(p)}</p>`).join('');
  const callout = step.callout ? `
    <div class="callout">
      <div class="callout-title"><span class="callout-marker"></span>${escapeHtml(step.callout.title)}</div>
      <p class="callout-body">${fmt(step.callout.body)}</p>
    </div>
  ` : '';
  const points = (step.points && step.points.length) ? `
    <div class="key-points-title">重點整理</div>
    <ul class="key-points">
      ${step.points.map((p, i) => `
        <li>
          <span class="kp-num">${i + 1}</span>
          <span>${fmt(p)}</span>
        </li>
      `).join('')}
    </ul>
  ` : '';

  return `
    <h1>${escapeHtml(step.heading)}</h1>
    <p class="subheading">${escapeHtml(step.subheading || '')}</p>
    ${paragraphs}
    ${callout}
    ${points}
  `;
}

function renderPractice(step) {
  const guideHtml = step.guideSteps ? `
    <div class="steps-guide">
      <ol>${step.guideSteps.map(s => `<li>${fmt(s)}</li>`).join('')}</ol>
    </div>
  ` : '';

  return `
    <h1>${escapeHtml(step.heading)}</h1>
    <p class="subheading">${fmt(step.intro || '')}</p>
    <div class="practice-grid">
      <div class="terminal">
        <div class="terminal-header">
          <div class="tl-dots"><span></span><span></span><span></span></div>
          <div class="terminal-title">Console — js</div>
        </div>
        <div class="terminal-body" id="terminalBody">
          <div class="terminal-line output">// 在下面橘框打程式碼，按 Enter 跑跑看</div>
          <div class="terminal-prompt-row">
            <span class="terminal-prompt">&gt;</span>
            <input class="terminal-input" id="terminalInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
          </div>
        </div>
      </div>
      <div class="practice-instruction">
        <div class="step-counter">步驟 1 / 1</div>
        <p>${fmt(step.hint || step.intro || '')}</p>
        ${guideHtml}
        ${step.command ? `
          <div class="guide-label">👇 跟著打這行</div>
          <button class="hint-code" id="hintCode">${escapeHtml(step.command)}</button>
          <p class="click-hint">點上面那行可以自動幫你填進去 ⤴</p>
        ` : ''}
        <p class="hint" id="practiceStatus"></p>
      </div>
    </div>
  `;
}

function attachPractice(step) {
  const input = document.getElementById('terminalInput');
  const body = document.getElementById('terminalBody');
  const status = document.getElementById('practiceStatus');
  const hintBtn = document.getElementById('hintCode');

  // 桌機才自動 focus（手機 focus 會跳出虛擬鍵盤）
  if (!window.matchMedia('(max-width: 768px)').matches) input.focus();

  // 點 hint code 就自動填入 input
  if (hintBtn) {
    hintBtn.addEventListener('click', () => {
      input.value = step.command;
      input.focus();
      // 短暫閃一下提示
      status.textContent = '幫你填好了！按 Enter 跑跑看';
      status.style.color = 'var(--orange-deep)';
    });
  }

  const validate = (val) => {
    if (step.validate?.type === 'regex') {
      const re = new RegExp(step.validate.pattern);
      return re.test(val.trim());
    }
    return val.trim() === step.command.trim();
  };

  const appendLine = (text, cls = 'output') => {
    const div = document.createElement('div');
    div.className = `terminal-line ${cls}`;
    div.textContent = text;
    body.insertBefore(div, body.querySelector('.terminal-prompt-row'));
  };

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    e.stopPropagation();
    const val = input.value;
    if (!val.trim()) return;

    // 顯示輸入歷史
    appendLine('> ' + val, 'output');

    // 試著真的執行（沙箱式 eval）
    let result, error;
    try {
      // 用 Function 跑避免污染 this
      result = new Function('"use strict"; return (' + val + ')')();
    } catch (e1) {
      try {
        result = new Function('"use strict";' + val)();
      } catch (e2) {
        error = e2.message;
      }
    }

    if (error) {
      appendLine('✗ ' + error, 'error');
    } else if (result !== undefined) {
      appendLine(typeof result === 'string' ? `"${result}"` : String(result));
    }

    if (validate(val)) {
      appendLine('✓ 答對了！按 Enter 繼續', 'success');
      state.stepCompleted = true;
      updateContinueButton();
      status.textContent = '完成！';
      status.style.color = 'var(--mint)';
      input.value = '';
      input.blur();
    } else {
      status.textContent = '再試一次，看看右邊的提示。';
      status.style.color = 'var(--orange-deep)';
      input.value = '';
    }

    body.scrollTop = body.scrollHeight;
  });
}

function renderFillBlank(step) {
  const parts = step.template.split('____');
  return `
    <h1>${escapeHtml(step.heading)}</h1>
    <p class="subheading">${fmt(step.intro || '')}</p>
    <div class="fill-blank-box">
      <span>${escapeHtml(parts[0] || '')}</span>
      <input class="fill-blank-input" id="fbInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
      <span>${escapeHtml(parts[1] || '')}</span>
    </div>
    <p class="fill-blank-feedback" id="fbFeedback"></p>
    <p style="text-align:center;color:var(--text-muted);font-size:14px">${fmt(step.hint || '')}</p>
    <div class="reveal-row">
      <button class="reveal-answer" id="fbReveal">🙈 我卡住了，看答案</button>
    </div>
  `;
}

function attachFillBlank(step) {
  const input = document.getElementById('fbInput');
  const fb = document.getElementById('fbFeedback');
  const reveal = document.getElementById('fbReveal');

  input.addEventListener('input', () => {
    const val = input.value.trim();
    if (!val) {
      fb.textContent = '';
      fb.className = 'fill-blank-feedback';
      state.stepCompleted = false;
      updateContinueButton();
      return;
    }
    if (val === step.answer) {
      fb.textContent = '✓ 正確！按 Enter 繼續';
      fb.className = 'fill-blank-feedback ok';
      state.stepCompleted = true;
    } else {
      fb.textContent = '再想想看～';
      fb.className = 'fill-blank-feedback err';
      state.stepCompleted = false;
    }
    updateContinueButton();
  });

  // 對的時候按 Enter 直接繼續
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && state.stepCompleted) {
      e.preventDefault();
      input.blur();
      onContinue();
    }
  });

  // 「看答案」按鈕：填入答案 + 標記為完成
  if (reveal) {
    reveal.addEventListener('click', () => {
      input.value = step.answer;
      fb.textContent = `答案是 ${step.answer} — 看懂了再按 Enter 繼續`;
      fb.className = 'fill-blank-feedback ok';
      state.stepCompleted = true;
      updateContinueButton();
      input.focus();
    });
  }
}

function renderQuiz(step) {
  return `
    <h1>${escapeHtml(step.heading)}</h1>
    <p class="quiz-question">${fmt(step.question)}</p>
    <div class="quiz-options" id="quizOptions">
      ${step.options.map((opt, i) => `
        <button class="quiz-option" data-i="${i}">${escapeHtml(opt.text)}</button>
      `).join('')}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
  `;
}

function attachQuiz(step) {
  const buttons = document.querySelectorAll('#quizOptions .quiz-option');
  const fb = document.getElementById('quizFeedback');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.i, 10);
      const opt = step.options[i];
      buttons.forEach(b => b.disabled = true);
      btn.classList.add(opt.correct ? 'correct' : 'wrong');
      fb.textContent = opt.feedback;
      fb.className = 'quiz-feedback show ' + (opt.correct ? 'ok' : 'err');

      if (opt.correct) {
        state.stepCompleted = true;
      } else {
        // 答錯後可以再選對的
        setTimeout(() => {
          buttons.forEach(b => {
            b.disabled = false;
            b.classList.remove('wrong');
          });
        }, 1500);
      }
      updateContinueButton();
    });
  });
}

/* ---------- 程式碼閱讀模式 ---------- */

function renderReadCode(step) {
  const lines = step.code.split('\n');
  const codeHtml = lines.map((line, i) => `
    <div class="cr-line" data-line="${i + 1}">
      <span class="cr-line-num">${i + 1}</span>
      <span class="cr-line-code">${escapeHtml(line) || '&nbsp;'}</span>
    </div>
  `).join('');

  const notesHtml = (step.annotations || []).map((a, i) => `
    <div class="cr-note" data-line="${a.line}">
      <span class="label">第 ${a.line} 行</span>
      <div>${fmt(a.text)}</div>
    </div>
  `).join('');

  const callout = step.callout ? `
    <div class="callout">
      <div class="callout-title"><span class="callout-marker"></span>${escapeHtml(step.callout.title)}</div>
      <p class="callout-body">${fmt(step.callout.body)}</p>
    </div>
  ` : '';

  return `
    <h1>${escapeHtml(step.heading)}</h1>
    <p class="subheading">${fmt(step.intro || '')}</p>
    <div class="code-reader">
      <div class="code-reader-header">
        <div class="tl-dots"><span></span><span></span><span></span></div>
        <div class="file-name">${escapeHtml(step.fileName || 'script.js')}</div>
      </div>
      <div class="code-reader-body">
        <div class="cr-code">${codeHtml}</div>
        <div class="cr-notes">
          ${notesHtml}
          <div class="cr-note default-note">
            <div style="color:var(--text-muted);font-size:13px">
              👈 點左邊任一行程式碼，看它在做什麼
            </div>
          </div>
        </div>
      </div>
    </div>
    ${callout}
  `;
}

function attachReadCode(step) {
  const lines = document.querySelectorAll('.cr-line');
  const notes = document.querySelectorAll('.cr-note');
  const defaultNote = document.querySelector('.default-note');

  // 預設顯示第一行的註解
  const first = document.querySelector('.cr-note[data-line]');
  if (first) {
    first.classList.add('active');
    const firstLine = document.querySelector('.cr-line[data-line="' + first.dataset.line + '"]');
    if (firstLine) firstLine.classList.add('active');
    if (defaultNote) defaultNote.style.display = 'none';
  }

  lines.forEach(lineEl => {
    lineEl.addEventListener('click', () => {
      lines.forEach(l => l.classList.remove('active'));
      notes.forEach(n => n.classList.remove('active'));
      lineEl.classList.add('active');
      const target = document.querySelector(`.cr-note[data-line="${lineEl.dataset.line}"]`);
      if (target) target.classList.add('active');
      if (defaultNote) defaultNote.style.display = 'none';
    });
  });
}

/* ---------- 自由挑戰 ---------- */

function renderChallenge(step) {
  const testsHtml = step.tests.map((t, i) => `
    <li class="test-item" data-i="${i}">
      <span class="test-icon">·</span>
      <span>${escapeHtml(t.call)}</span>
    </li>
  `).join('');

  const hintsHtml = (step.hints || []).map(h => `<li>${fmt(h)}</li>`).join('');

  return `
    <h1>${escapeHtml(step.heading)}</h1>
    <p class="subheading">${fmt(step.intro || '')}</p>
    <div class="challenge-grid">
      <div class="challenge-editor-wrap">
        <div class="challenge-editor-header">
          <div class="tl-dots"><span></span><span></span><span></span></div>
          <div class="file-name">challenge.js</div>
        </div>
        <textarea class="challenge-editor" id="chEditor" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off">${escapeHtml(step.starter || '')}</textarea>
        <div class="challenge-toolbar">
          <button class="run-btn" id="runBtn">▶ 跑跑看</button>
          ${hintsHtml ? '<button class="hint-btn" id="hintToggle">💡 提示</button>' : ''}
        </div>
      </div>
      <div class="challenge-side">
        <h3>過關條件</h3>
        <p>每一個呼叫都要回傳右邊註解的結果。</p>
        <ul class="test-list" id="testList">${testsHtml}</ul>
        ${hintsHtml ? `
          <div class="hint-list" id="hintList">
            <strong style="font-size:13px">提示：</strong>
            <ul>${hintsHtml}</ul>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function attachChallenge(step) {
  const editor = document.getElementById('chEditor');
  const runBtn = document.getElementById('runBtn');
  const hintToggle = document.getElementById('hintToggle');
  const hintList = document.getElementById('hintList');
  const testItems = document.querySelectorAll('.test-item');

  if (hintToggle) {
    hintToggle.addEventListener('click', () => {
      hintList.classList.toggle('show');
    });
  }

  runBtn.addEventListener('click', () => {
    const userCode = editor.value;
    let allPass = true;

    step.tests.forEach((test, i) => {
      const item = testItems[i];
      const icon = item.querySelector('.test-icon');
      item.classList.remove('pass', 'fail');

      try {
        const result = new Function('"use strict";\n' + userCode + '\nreturn (' + test.call + ');')();
        const pass = deepEqual(result, test.expected);
        if (pass) {
          item.classList.add('pass');
          icon.textContent = '✓';
        } else {
          item.classList.add('fail');
          icon.textContent = '✗';
          allPass = false;
        }
      } catch (e) {
        item.classList.add('fail');
        icon.textContent = '✗';
        allPass = false;
      }
    });

    if (allPass) {
      state.stepCompleted = true;
      updateContinueButton();
    }
  });

  // 支援 Tab 縮排（不跳焦點）
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 2;
    }
  });
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a && b && typeof a === 'object') {
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every(k => deepEqual(a[k], b[k]));
  }
  return false;
}

/* ---------- 導航 ---------- */

function updateContinueButton() {
  const btn = document.getElementById('continueBtn');
  btn.disabled = !state.stepCompleted;
  const isLast = state.stepIdx === state.lesson.steps.length - 1;
  const label = isLast ? '完成本節' : '繼續';
  btn.innerHTML = `${label} <span class="enter-icon">⏎</span>`;
}

function onContinue() {
  if (!state.stepCompleted) return;
  Progress.markStepDone(state.lesson.id, state.stepIdx);

  if (state.stepIdx < state.lesson.steps.length - 1) {
    state.stepIdx++;
    renderSidebar();
    renderStep();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    // 整節完成 → 回章節地圖
    showLessonComplete();
  }
}

function goToStep(i) {
  state.stepIdx = i;
  renderSidebar();
  renderStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showLessonComplete() {
  const idx = state.lessonIdx;
  const lessons = state.chapter.lessons;
  const prev = idx > 0 ? lessons[idx - 1] : null;

  // 找下一節：先看本章下一節，沒有就跨到下一章第一節有內容的
  let next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
  let nextHasContent = next && next.steps && next.steps.length > 0;
  if (!nextHasContent) {
    const chIdx = CHAPTERS.findIndex(c => c.id === state.chapter.id);
    for (let ci = chIdx + 1; ci < CHAPTERS.length; ci++) {
      const firstWithContent = CHAPTERS[ci].lessons.find(l => l.steps && l.steps.length > 0);
      if (firstWithContent) {
        next = firstWithContent;
        nextHasContent = true;
        break;
      }
    }
  }

  const navCards = `
    <div class="complete-nav">
      ${prev ? `
        <a class="nav-card prev" href="lesson.html?lesson=${prev.id}">
          <span class="nav-card-dir">← 上一節</span>
          <span class="nav-card-num">${prev.id}</span>
          <span class="nav-card-title">${escapeHtml(prev.title)}</span>
        </a>
      ` : '<div></div>'}
      ${nextHasContent ? `
        <a class="nav-card next" href="lesson.html?lesson=${next.id}">
          <span class="nav-card-dir">下一節 →</span>
          <span class="nav-card-num">${next.id}</span>
          <span class="nav-card-title">${escapeHtml(next.title)}</span>
        </a>
      ` : `
        <a class="nav-card next" href="map.html">
          <span class="nav-card-dir">回章節地圖 →</span>
          <span class="nav-card-title">看看下一章要學什麼</span>
        </a>
      `}
    </div>
  `;

  document.getElementById('lessonContent').innerHTML = `
    <div class="lesson-complete">
      <div class="complete-icon">🎉</div>
      <h1>這節完成了！</h1>
      <p class="complete-sub">
        你剛剛學完了 <strong>${escapeHtml(state.lesson.title)}</strong>
      </p>
      ${navCards}
    </div>
  `;
  document.getElementById('continueBtn').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

init();
