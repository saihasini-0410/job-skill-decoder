import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  FileText,
  Globe,
  GraduationCap,
  Sparkles,
  Wand2,
} from 'lucide-react';
import AnalysisLoader from './AnalysisLoader';

const EXPERIENCE_LEVELS = [
  {
    value: 'student_first_intern',
    label: 'College Student / First Internship',
    hint: 'Jargon-free explanations tailored for beginners',
  },
  {
    value: 'fresh_graduate',
    label: 'Fresh Graduate',
    hint: 'Bridges coursework to entry-level engineering work',
  },
  {
    value: 'entry_level',
    label: 'Junior / Early-Career (0–2 yrs)',
    hint: 'Concise practical breakdown and priority gaps',
  },
];

const LANGUAGES = ['English', 'Spanish', 'Hindi', 'French', 'German', 'Portuguese'];

export default function JobInputSection({
  preferences,
  onPreferencesChange,
  onAnalyze,
  onLoadSample,
  isAnalyzing,
  serverError,
  health,
  onBack,
}) {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [useDemoMode, setUseDemoMode] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [loadingSample, setLoadingSample] = useState(false);

  const geminiAvailable = Boolean(health?.gemini_configured);
  const trimmedLen = jobDescription.trim().length;

  const handleLoadSampleClick = async () => {
    setValidationError('');
    setLoadingSample(true);
    try {
      const sample = await onLoadSample();
      setJobTitle(sample.job_title || 'Software Development Intern (Backend & Full-Stack)');
      setJobDescription(sample.job_description || '');
      if (sample.experience_level || sample.language) {
        onPreferencesChange({
          experienceLevel: sample.experience_level || preferences.experienceLevel,
          language: sample.language || preferences.language,
        });
      }
    } finally {
      setLoadingSample(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (trimmedLen < 40) {
      setValidationError(
        'Please paste a job or internship description of at least 40 characters (or load the sample Software Development Intern posting).'
      );
      return;
    }
    setValidationError('');
    onAnalyze({
      job_title: jobTitle.trim(),
      job_description: jobDescription.trim(),
      experience_level: preferences.experienceLevel,
      language: preferences.language,
      use_demo: useDemoMode,
    });
  };

  if (isAnalyzing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <AnalysisLoader
          usingGemini={geminiAvailable && !useDemoMode}
          jobTitle={jobTitle.trim() || 'Your Target Role'}
        />
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-slide-up">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-[#0B1F3A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Overview
        </button>

        <button
          type="button"
          onClick={handleLoadSampleClick}
          disabled={loadingSample}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60"
        >
          <Wand2 className="h-4 w-4" />
          {loadingSample ? 'Loading Sample...' : 'Load Sample: Software Development Intern'}
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Card Header */}
        <div className="border-b border-slate-200 bg-gradient-to-r from-[#0B1F3A] to-[#133362] px-6 py-6 text-white sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Decode a Job or Internship Posting
              </h1>
              <p className="mt-1.5 text-sm text-blue-100">
                Paste the full description below. We&apos;ll translate jargon, separate must-have vs.
                preferred skills, and map your next learning steps.
              </p>
            </div>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                geminiAvailable && !useDemoMode
                  ? 'border-emerald-300/40 bg-emerald-400/15 text-emerald-100'
                  : 'border-amber-300/40 bg-amber-400/15 text-amber-100'
              }`}
            >
              {geminiAvailable && !useDemoMode ? 'Powered by Gemini AI' : 'Demo Mode Ready'}
            </span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
          {/* Metadata Controls Row */}
          <div className="grid gap-5 md:grid-cols-3">
            {/* Job Title */}
            <div>
              <label
                htmlFor="job-title"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <Briefcase className="h-4 w-4 text-blue-600" />
                Job Title <span className="text-xs font-normal text-slate-400">(Optional)</span>
              </label>
              <input
                id="job-title"
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Software Development Intern"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Experience Level */}
            <div>
              <label
                htmlFor="experience-level"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <GraduationCap className="h-4 w-4 text-blue-600" />
                Your Experience Level
              </label>
              <select
                id="experience-level"
                value={preferences.experienceLevel}
                onChange={(e) =>
                  onPreferencesChange({
                    ...preferences,
                    experienceLevel: e.target.value,
                  })
                }
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <option key={lvl.value} value={lvl.value}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Explanation Language */}
            <div>
              <label
                htmlFor="explanation-language"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <Globe className="h-4 w-4 text-blue-600" />
                Explanation Language
              </label>
              <select
                id="explanation-language"
                value={preferences.language}
                onChange={(e) =>
                  onPreferencesChange({
                    ...preferences,
                    language: e.target.value,
                  })
                }
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Large Job Description Textarea */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="job-description"
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-800"
              >
                <FileText className="h-4 w-4 text-blue-600" />
                Complete Job or Internship Description
              </label>
              <span
                className={`text-xs font-medium ${
                  trimmedLen >= 40 ? 'text-emerald-600' : 'text-slate-400'
                }`}
              >
                {trimmedLen} characters {trimmedLen < 40 ? '(min 40)' : '✓'}
              </span>
            </div>

            <textarea
              id="job-description"
              rows={12}
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Paste the full job posting here — including Responsibilities, Required Qualifications, and Preferred Skills..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Validation or Server Error */}
          {(validationError || serverError) && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{validationError || serverError}</span>
            </div>
          )}

          {/* Footer Action Row */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={useDemoMode || !geminiAvailable}
                  disabled={!geminiAvailable}
                  onChange={(e) => setUseDemoMode(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>
                  {geminiAvailable
                    ? 'Use Demo Mode instead of live Gemini API'
                    : 'Demo Mode active (GEMINI_API_KEY not configured in backend/.env)'}
                </span>
              </label>
              <p className="text-[11px] text-slate-400">
                Note: Your selections and roadmap checklist progress are saved only in your browser&apos;s LocalStorage.
              </p>
            </div>

            <div className="flex w-full items-center gap-3 sm:w-auto">
              {jobDescription && (
                <button
                  type="button"
                  onClick={() => {
                    setJobTitle('');
                    setJobDescription('');
                    setValidationError('');
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:flex-initial"
              >
                <Sparkles className="h-4 w-4" />
                <span>Analyze Job Description</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
