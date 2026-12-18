import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ListChecks,
  PlusCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import { computeRoadmapProgress, computeSkillGapSummary } from '../utils/gapCalculator';
import RoleOverviewCard from './RoleOverviewCard';
import QualificationsSection from './QualificationsSection';
import SkillsAnalysisSection from './SkillsAnalysisSection';
import SkillGapPanel from './SkillGapPanel';
import LearningRoadmapSection from './LearningRoadmapSection';

const EMPTY_MAP = {};

const DASHBOARD_TABS = [
  { id: 'all', label: 'Complete Dashboard' },
  { id: 'role', label: '1. Role & Qualifications' },
  { id: 'skills', label: '2. Skills & Gap Check' },
  { id: 'roadmap', label: '3. Learning Roadmap' },
];

export default function ResultsDashboard({
  analysis,
  progress,
  onUpdateSkillStatus,
  onMarkRemainingUnknown,
  onResetStatuses,
  onToggleTask,
  onToggleStepAll,
  onPersonalizeRoadmap,
  isRefiningRoadmap,
  roadmapError,
  onDecodeAnother,
}) {
  const [activeTab, setActiveTab] = useState('all');

  const skillStatuses = progress?.skillStatuses || EMPTY_MAP;
  const checkedTasks = progress?.checkedTasks || EMPTY_MAP;
  const refinedSummary = progress?.refinedSummary || '';

  const gapSummary = useMemo(
    () =>
      computeSkillGapSummary(
        analysis.technical_skills,
        analysis.soft_skills,
        skillStatuses
      ),
    [analysis.technical_skills, analysis.soft_skills, skillStatuses]
  );

  const roadmapProgress = useMemo(
    () => computeRoadmapProgress(analysis.roadmap_steps, checkedTasks),
    [analysis.roadmap_steps, checkedTasks]
  );

  const handleGenerateAndFocusRoadmap = async () => {
    await onPersonalizeRoadmap();
    if (activeTab === 'skills') {
      setActiveTab('roadmap');
    } else {
      const el = document.getElementById('roadmap-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-slide-up">
      {/* Mode Notice Banner (Demo vs Live Gemini) */}
      <div
        className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 text-sm ${
          analysis.mode === 'demo'
            ? 'border-amber-200 bg-amber-50 text-amber-900'
            : 'border-emerald-200 bg-emerald-50 text-emerald-900'
        }`}
      >
        <div className="flex items-center gap-2.5">
          {analysis.mode === 'demo' ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
          ) : (
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" />
          )}
          <div>
            <span className="font-bold uppercase tracking-wide text-xs mr-2">
              {analysis.mode === 'demo' ? 'Demo Mode' : 'Gemini AI Live'}
            </span>
            <span>{analysis.mode_reason}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={onDecodeAnother}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-2xs ring-1 ring-slate-200 transition hover:bg-slate-50"
        >
          <PlusCircle className="h-3.5 w-3.5 text-blue-600" />
          Decode Another Job
        </button>
      </div>

      {/* Top Executive KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Decoded Role</span>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-base font-bold text-[#0B1F3A] line-clamp-1">
            {analysis.role_explanation?.job_title}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Language: {analysis.language} • {analysis.technical_skills.length} Tech /{' '}
            {analysis.soft_skills.length} Soft skills
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Compulsory vs. Preferred</span>
            <Target className="h-4 w-4 text-rose-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#0B1F3A]">
            {gapSummary.compulsoryTotal}{' '}
            <span className="text-sm font-medium text-slate-500">
              compulsory / {gapSummary.preferredTotal} preferred
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {gapSummary.assessedCount}/{gapSummary.totalCount} skills self-rated
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Compulsory Coverage</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#0B1F3A]">
            {gapSummary.assessedCount === 0
              ? 'Unrated'
              : `${gapSummary.compulsoryCoveragePercent}%`}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {gapSummary.urgentGaps.length} urgent gap(s) • Explainable math
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Checklist Progress</span>
            <ListChecks className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-[#0B1F3A]">
            {roadmapProgress.percent}%
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {roadmapProgress.completedTasks} of {roadmapProgress.totalTasks} tasks checked
          </div>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
        {DASHBOARD_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab.id
                ? 'bg-[#0B1F3A] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {roadmapError && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{roadmapError}</span>
        </div>
      )}

      {/* Main Content Sections */}
      <div className="mt-6 space-y-8">
        {(activeTab === 'all' || activeTab === 'role') && (
          <>
            <RoleOverviewCard roleExplanation={analysis.role_explanation} />
            <QualificationsSection qualifications={analysis.qualifications} />
          </>
        )}

        {(activeTab === 'all' || activeTab === 'skills') && (
          <>
            <SkillsAnalysisSection
              technicalSkills={analysis.technical_skills}
              softSkills={analysis.soft_skills}
              skillStatuses={skillStatuses}
              onUpdateSkillStatus={onUpdateSkillStatus}
              onMarkRemainingUnknown={onMarkRemainingUnknown}
              onResetStatuses={onResetStatuses}
            />
            <SkillGapPanel
              gapSummary={gapSummary}
              onGenerateRoadmap={handleGenerateAndFocusRoadmap}
              isRefiningRoadmap={isRefiningRoadmap}
            />
          </>
        )}

        {(activeTab === 'all' || activeTab === 'roadmap') && (
          <div id="roadmap-section">
            <LearningRoadmapSection
              roadmapSteps={analysis.roadmap_steps}
              refinedSummary={refinedSummary}
              checkedTasks={checkedTasks}
              skillStatuses={skillStatuses}
              onToggleTask={onToggleTask}
              onToggleStepAll={onToggleStepAll}
              onPersonalizeRoadmap={onPersonalizeRoadmap}
              isRefining={isRefiningRoadmap}
            />
          </div>
        )}
      </div>
    </div>
  );
}
