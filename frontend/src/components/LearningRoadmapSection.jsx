import {
  CheckCircle2,
  CheckSquare,
  Clock,
  ExternalLink,
  ListChecks,
  RefreshCw,
  Search,
  Square,
} from 'lucide-react';
import { computeRoadmapProgress } from '../utils/gapCalculator';

function StepRelevanceBadge({ step, skillStatuses }) {
  if (step.requirement_type === 'project') {
    return (
      <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
        Portfolio Capstone
      </span>
    );
  }

  const status = step.related_skill_id ? skillStatuses[step.related_skill_id] : null;
  if (status === 'known') {
    return (
      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
        Already Know (Quick Review)
      </span>
    );
  }
  if (status === 'unknown' && step.requirement_type === 'compulsory') {
    return (
      <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
        Priority Gap • Compulsory
      </span>
    );
  }
  if (status === 'learning') {
    return (
      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
        In Progress
      </span>
    );
  }
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
        step.requirement_type === 'compulsory'
          ? 'bg-rose-50 text-rose-700'
          : 'bg-sky-50 text-sky-700'
      }`}
    >
      {step.requirement_type === 'compulsory' ? 'Compulsory' : 'Preferred Bonus'}
    </span>
  );
}

export default function LearningRoadmapSection({
  roadmapSteps = [],
  refinedSummary = '',
  checkedTasks = {},
  skillStatuses = {},
  onToggleTask,
  onToggleStepAll,
  onPersonalizeRoadmap,
  isRefining,
}) {
  const progress = computeRoadmapProgress(roadmapSteps, checkedTasks);

  return (
    <div className="space-y-6">
      {/* Progress Overview Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Interactive Learning Checklist
            </span>
            <h3 className="mt-0.5 text-xl font-bold text-[#0B1F3A]">
              Your Step-by-Step Beginner Roadmap
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {refinedSummary ||
                'Work through these ordered steps and check off tasks as you learn. Progress saves automatically in your browser.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onPersonalizeRoadmap}
            disabled={isRefining}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${isRefining ? 'animate-spin' : ''}`} />
            <span>{isRefining ? 'Updating Plan...' : 'Reorder Plan from My Skill Ratings'}</span>
          </button>
        </div>

        {/* Checklist Progress Bar */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2 font-semibold text-[#0B1F3A]">
              <ListChecks className="h-4 w-4 text-blue-600" />
              <span>
                {progress.completedTasks} of {progress.totalTasks} action items completed
              </span>
              <span className="text-xs font-normal text-slate-500">
                ({progress.completedSteps}/{progress.totalSteps} steps finished)
              </span>
            </div>
            <span className="font-bold text-blue-700">{progress.percent}%</span>
          </div>
          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-emerald-500 transition-all duration-300"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Ordered Roadmap Cards */}
      <div className="space-y-4">
        {roadmapSteps.map((step, idx) => {
          const tasks = step.checklist_tasks || [];
          const doneCount = tasks.filter((_, tIdx) => checkedTasks[`${step.id}::${tIdx}`]).length;
          const allDone = tasks.length > 0 && doneCount === tasks.length;

          return (
            <div
              key={step.id}
              className={`rounded-2xl border bg-white p-5 shadow-xs transition sm:p-6 ${
                allDone ? 'border-emerald-300 bg-emerald-50/15' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${
                      allDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0B1F3A] text-white'
                    }`}
                  >
                    {allDone ? <CheckCircle2 className="h-5 w-5" /> : step.order || idx + 1}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                        {step.phase}
                      </span>
                      <StepRelevanceBadge step={step} skillStatuses={skillStatuses} />
                    </div>
                    <h4 className="mt-1 text-lg font-bold text-[#0B1F3A]">{step.title}</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    {step.estimated_hours}
                  </span>
                  {tasks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onToggleStepAll(step.id, tasks.length, !allDone)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                    >
                      {allDone ? 'Uncheck Step' : 'Complete Step'}
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-5">
                  <div className="rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">Why this step comes here: </span>
                    {step.why_this_order}
                  </div>
                  <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-xs leading-relaxed text-blue-950">
                    <span className="font-semibold">Starter mini-task: </span>
                    {step.beginner_action_plan}
                  </div>

                  {step.free_search_topics?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                        <Search className="h-3 w-3" />
                        Study topics:
                      </span>
                      {step.free_search_topics.map((topic) => (
                        <a
                          key={topic}
                          href={`https://www.google.com/search?q=${encodeURIComponent(topic)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-700"
                        >
                          {topic}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Interactive Sub-Task Checklist */}
                <div className="lg:col-span-7">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Action Checklist</span>
                    <span>
                      {doneCount}/{tasks.length} done
                    </span>
                  </div>
                  <div className="space-y-2">
                    {tasks.map((task, tIdx) => {
                      const key = `${step.id}::${tIdx}`;
                      const checked = Boolean(checkedTasks[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onToggleTask(key)}
                          className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                            checked
                              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                          )}
                          <span className={checked ? 'line-through opacity-80' : ''}>
                            {task}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
