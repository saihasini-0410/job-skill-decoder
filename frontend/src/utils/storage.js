const STORAGE_KEYS = {
  PREFERENCES: 'jsd_preferences_v1',
  ANALYSES: 'jsd_saved_analyses_v1',
  ACTIVE_ID: 'jsd_active_analysis_id_v1',
  PROGRESS: 'jsd_progress_by_analysis_v1',
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadPreferences() {
  return safeRead(STORAGE_KEYS.PREFERENCES, {
    experienceLevel: 'student_first_intern',
    language: 'English',
  });
}

export function savePreferences(prefs) {
  safeWrite(STORAGE_KEYS.PREFERENCES, prefs);
}

export function loadSavedAnalyses() {
  return safeRead(STORAGE_KEYS.ANALYSES, []);
}

export function saveAnalysisToHistory(analysis) {
  const existing = loadSavedAnalyses();
  const filtered = existing.filter((item) => item.analysis_id !== analysis.analysis_id);
  const updated = [
    {
      ...analysis,
      savedAt: new Date().toISOString(),
    },
    ...filtered,
  ].slice(0, 8);
  safeWrite(STORAGE_KEYS.ANALYSES, updated);
  safeWrite(STORAGE_KEYS.ACTIVE_ID, analysis.analysis_id);
  return updated;
}

export function loadActiveAnalysisId() {
  return safeRead(STORAGE_KEYS.ACTIVE_ID, null);
}

export function saveActiveAnalysisId(id) {
  safeWrite(STORAGE_KEYS.ACTIVE_ID, id);
}

export function loadProgressMap() {
  return safeRead(STORAGE_KEYS.PROGRESS, {});
}

export function loadAnalysisProgress(analysisId) {
  if (!analysisId) {
    return { skillStatuses: {}, checkedTasks: {}, refinedSummary: '' };
  }
  const all = loadProgressMap();
  return all[analysisId] || { skillStatuses: {}, checkedTasks: {}, refinedSummary: '' };
}

export function saveAnalysisProgress(analysisId, progress) {
  if (!analysisId) return;
  const all = loadProgressMap();
  all[analysisId] = progress;
  safeWrite(STORAGE_KEYS.PROGRESS, all);
}

export function deleteSavedAnalysis(analysisId) {
  const updated = loadSavedAnalyses().filter((item) => item.analysis_id !== analysisId);
  safeWrite(STORAGE_KEYS.ANALYSES, updated);

  const allProgress = loadProgressMap();
  delete allProgress[analysisId];
  safeWrite(STORAGE_KEYS.PROGRESS, allProgress);

  const activeId = loadActiveAnalysisId();
  if (activeId === analysisId) {
    saveActiveAnalysisId(updated[0]?.analysis_id || null);
  }
  return updated;
}
