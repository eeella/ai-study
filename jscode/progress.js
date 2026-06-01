// 進度管理 — 全部存在 localStorage
// 結構：{ completed: { "1.1:0": true, "1.1:1": true, ... } }

const STORAGE_KEY = 'jscode-progress-v1';

const Progress = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { completed: {} };
    } catch {
      return { completed: {} };
    }
  },

  save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },

  stepKey(lessonId, stepIndex) {
    return `${lessonId}:${stepIndex}`;
  },

  isStepDone(lessonId, stepIndex) {
    const state = this.load();
    return !!state.completed[this.stepKey(lessonId, stepIndex)];
  },

  markStepDone(lessonId, stepIndex) {
    const state = this.load();
    state.completed[this.stepKey(lessonId, stepIndex)] = true;
    this.save(state);
  },

  // 一個小節算完成：所有步驟都完成、且步驟數 > 0
  isLessonDone(lesson) {
    if (!lesson.steps || lesson.steps.length === 0) return false;
    return lesson.steps.every((_, i) => this.isStepDone(lesson.id, i));
  },

  lessonDoneSteps(lesson) {
    if (!lesson.steps) return 0;
    return lesson.steps.filter((_, i) => this.isStepDone(lesson.id, i)).length;
  },

  // 整章進度：完成的小節 / 總小節
  chapterProgress(chapter) {
    const total = chapter.lessons.length;
    const done = chapter.lessons.filter(l => this.isLessonDone(l)).length;
    return { done, total, pct: total ? done / total : 0 };
  },

  // 全站進度
  overallProgress(chapters) {
    let done = 0;
    let total = 0;
    chapters.forEach(ch => {
      total += ch.lessons.length;
      done += ch.lessons.filter(l => this.isLessonDone(l)).length;
    });
    return { done, total, pct: total ? done / total : 0 };
  },

  // 重置（給開發測試）
  reset() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
