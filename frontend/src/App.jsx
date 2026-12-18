import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import JobInputSection from './components/JobInputSection';
import ResultsDashboard from './components/ResultsDashboard';
import {
  analyzeJobPosting,
  fetchHealth,
  fetchSampleJob,
  refineLearningRoadmap,
} from './services/api';
import {
  deleteSavedAnalysis,
  loadActiveAnalysisId,
  loadAnalysisProgress,
  loadPreferences,
  loadSavedAnalyses,
  saveActiveAnalysisId,
  saveAnalysisProgress,
  saveAnalysisToHistory,
  savePreferences,
} from './utils/storage';

const FALLBACK_SAMPLE_JOB = {
  job_title: 'Software Development Intern (Backend & Full-Stack)',
  experience_level: 'student_first_intern',
  language: 'English',
  job_description: `Company: BrightStack Cloud Solutions
Role: Software Development Intern (Summer / Fall 2026)

What You Will Do:
- Build and maintain RESTful API endpoints in Python (FastAPI) or Node.js.
- Implement responsive UI components using React, HTML/CSS, and JavaScript.
- Write SQL queries in PostgreSQL and collaborate via GitHub Pull Requests.

Required Qualifications:
- Pursuing a Computer Science / IT degree or equivalent practical project experience.
- Foundation in Python or JavaScript, OOP / Data Structures, and Git basics.

Preferred Qualifications:
- Project using React or FastAPI/Express, SQL, Docker, or pytest/Jest.`,
};

export default function App() {
  const [health, setHealth] = useState(null);
  const [preferences, setPreferences] = useState(() => loadPreferences());
  const [savedAnalyses, setSavedAnalyses] = useState(() => loadSavedAnalyses());
  const [activeAnalysisId, setActiveAnalysisId] = useState(() => loadActiveAnalysisId());
  const [activeView, setActiveView] = useState(() =>
    loadActiveAnalysisId() && loadSavedAnalyses().length > 0 ? 'landing' : 'landing'
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState('');
  const [isRefiningRoadmap, setIsRefiningRoadmap] = useState(false);
  const [roadmapError, setRoadmapError] = useState('');

  const activeAnalysis = useMemo(() => {
    if (!savedAnalyses.length) return null;
    return (
      savedAnalyses.find((item) => item.analysis_id === activeAnalysisId) ||
      savedAnalyses[0]
    );
  }, [savedAnalyses, activeAnalysisId]);

  const [progress, setProgress] = useState(() =>
    loadAnalysisProgress(loadActiveAnalysisId())
  );

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch(() => setHealth({ status: 'offline', gemini_configured: false }));
  }, []);

  const handlePreferencesChange = (nextPrefs) => {
    setPreferences(nextPrefs);
    savePreferences(nextPrefs);
  };

  const handleLoadSample = async () => {
    try {
      return await fetchSampleJob();
    } catch {
      return FALLBACK_SAMPLE_JOB;
    }
  };

  const handleAnalyze = async (payload) => {
    setAnalyzeError('');
    setIsAnalyzing(true);
    try {
      const result = await analyzeJobPosting(payload);
      const updatedHistory = saveAnalysisToHistory(result);
      setSavedAnalyses(updatedHistory);
      setActiveAnalysisId(result.analysis_id);
      setProgress(loadAnalysisProgress(result.analysis_id));
      setActiveView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setAnalyzeError(
        err.message || 'Unable to analyze the job description. Make sure the backend server is running.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadSampleAndDecode = async () => {
    setActiveView('input');
    const sample = await handleLoadSample();
    await handleAnalyze({
      job_title: sample.job_title,
      job_description: sample.job_description,
      experience_level: sample.experience_level || preferences.experienceLevel,
      language: sample.language || preferences.language,
      use_demo: !health?.gemini_configured,
    });
  };

  const persistProgress = (nextProgress) => {
    setProgress(nextProgress);
    if (activeAnalysis?.analysis_id) {
      saveAnalysisProgress(activeAnalysis.analysis_id, nextProgress);
    }
  };

  const handleUpdateSkillStatus = (skillId, nextStatus) => {
    const nextStatuses = { ...(progress.skillStatuses || {}) };
    if (!nextStatus) {
      delete nextStatuses[skillId];
    } else {
      nextStatuses[skillId] = nextStatus;
    }
    persistProgress({
      ...progress,
      skillStatuses: nextStatuses,
    });
  };

  const handleMarkRemainingUnknown = () => {
    if (!activeAnalysis) return;
    const nextStatuses = { ...(progress.skillStatuses || {}) };
    const allSkills = [
      ...(activeAnalysis.technical_skills || []),
      ...(activeAnalysis.soft_skills || []),
    ];
    for (const skill of allSkills) {
      if (!nextStatuses[skill.id]) {
        nextStatuses[skill.id] = 'unknown';
      }
    }
    persistProgress({
      ...progress,
      skillStatuses: nextStatuses,
    });
  };

  const handleResetStatuses = () => {
    persistProgress({
      ...progress,
      skillStatuses: {},
    });
  };

  const handleToggleTask = (taskKey) => {
    const nextTasks = {
      ...(progress.checkedTasks || {}),
      [taskKey]: !progress.checkedTasks?.[taskKey],
    };
    persistProgress({
      ...progress,
      checkedTasks: nextTasks,
    });
  };

  const handleToggleStepAll = (stepId, taskCount, targetState) => {
    const nextTasks = { ...(progress.checkedTasks || {}) };
    for (let i = 0; i < taskCount; i += 1) {
      nextTasks[`${stepId}::${i}`] = targetState;
    }
    persistProgress({
      ...progress,
      checkedTasks: nextTasks,
    });
  };

  const handlePersonalizeRoadmap = async () => {
    if (!activeAnalysis) return;
    setRoadmapError('');
    setIsRefiningRoadmap(true);
    try {
      const response = await refineLearningRoadmap({
        job_title: activeAnalysis.role_explanation?.job_title || 'Target Role',
        experience_level: activeAnalysis.experience_level || preferences.experienceLevel,
        language: activeAnalysis.language || preferences.language,
        technical_skills: activeAnalysis.technical_skills || [],
        soft_skills: activeAnalysis.soft_skills || [],
        skill_statuses: progress.skillStatuses || {},
        use_demo: activeAnalysis.mode === 'demo',
      });

      const updatedAnalysis = {
        ...activeAnalysis,
        roadmap_steps: response.roadmap_steps,
      };
      const updatedHistory = saveAnalysisToHistory(updatedAnalysis);
      setSavedAnalyses(updatedHistory);
      persistProgress({
        ...progress,
        refinedSummary: response.summary_advice || '',
      });
    } catch (err) {
      setRoadmapError(err.message || 'Could not update roadmap right now.');
    } finally {
      setIsRefiningRoadmap(false);
    }
  };

  const handleSelectSaved = (analysisId) => {
    saveActiveAnalysisId(analysisId);
    setActiveAnalysisId(analysisId);
    setProgress(loadAnalysisProgress(analysisId));
    setActiveView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteSaved = (analysisId) => {
    const updated = deleteSavedAnalysis(analysisId);
    setSavedAnalyses(updated);
    if (activeAnalysisId === analysisId) {
      const nextId = updated[0]?.analysis_id || null;
      setActiveAnalysisId(nextId);
      setProgress(loadAnalysisProgress(nextId));
      if (!nextId && activeView === 'results') {
        setActiveView('input');
      }
    }
  };

  const handleNavigate = (view) => {
    if (view === 'results' && !activeAnalysis) {
      setActiveView('input');
    } else {
      setActiveView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        health={health}
        savedAnalyses={savedAnalyses}
        activeAnalysisId={activeAnalysis?.analysis_id}
        onSelectSaved={handleSelectSaved}
        onDeleteSaved={handleDeleteSaved}
      />

      <main className="flex-1">
        {activeView === 'landing' && (
          <LandingPage
            onStartDecoding={() => handleNavigate('input')}
            onLoadSampleAndDecode={handleLoadSampleAndDecode}
          />
        )}

        {activeView === 'input' && (
          <JobInputSection
            preferences={preferences}
            onPreferencesChange={handlePreferencesChange}
            onAnalyze={handleAnalyze}
            onLoadSample={handleLoadSample}
            isAnalyzing={isAnalyzing}
            serverError={analyzeError}
            health={health}
            onBack={() => handleNavigate('landing')}
          />
        )}

        {activeView === 'results' && activeAnalysis && (
          <ResultsDashboard
            analysis={activeAnalysis}
            progress={progress}
            onUpdateSkillStatus={handleUpdateSkillStatus}
            onMarkRemainingUnknown={handleMarkRemainingUnknown}
            onResetStatuses={handleResetStatuses}
            onToggleTask={handleToggleTask}
            onToggleStepAll={handleToggleStepAll}
            onPersonalizeRoadmap={handlePersonalizeRoadmap}
            isRefiningRoadmap={isRefiningRoadmap}
            roadmapError={roadmapError}
            onDecodeAnother={() => handleNavigate('input')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-bold text-[#0B1F3A]">JOB SKILL DECODER</span> — Decode the Job.
          Discover Your Skills. Build Your Future.
        </div>
      </footer>
    </div>
  );
}
