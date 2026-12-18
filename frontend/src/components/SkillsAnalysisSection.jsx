import { useState } from 'react';
import { Code2, Lightbulb, MessageSquareHeart, RotateCcw } from 'lucide-react';

const STATUS_OPTIONS = [
  {
    value: 'known',
    label: 'Already Know',
    activeClass: 'border-emerald-600 bg-emerald-600 text-white shadow-2xs',
    idleClass: 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700',
  },
  {
    value: 'learning',
    label: 'Learning',
    activeClass: 'border-amber-500 bg-amber-500 text-white shadow-2xs',
    idleClass: 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-700',
  },
  {
    value: 'unknown',
    label: "Don't Know",
    activeClass: 'border-rose-600 bg-rose-600 text-white shadow-2xs',
    idleClass: 'border-slate-200 bg-white text-slate-600 hover:border-rose-300 hover:text-rose-700',
  },
];

function RequirementBadge({ type }) {
  if (type === 'compulsory') {
    return (
      <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
        Compulsory
      </span>
    );
  }
  return (
    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
      Preferred Bonus
    </span>
  );
}

function StatusSelector({ skillId, currentStatus, onSelect }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Skill familiarity">
      {STATUS_OPTIONS.map((opt) => {
        const isActive = currentStatus === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onSelect(skillId, isActive ? null : opt.value)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              isActive ? opt.activeClass : opt.idleClass
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default function SkillsAnalysisSection({
  technicalSkills = [],
  softSkills = [],
  skillStatuses = {},
  onUpdateSkillStatus,
  onMarkRemainingUnknown,
  onResetStatuses,
}) {
  const [filter, setFilter] = useState('all');

  const filterFn = (skill) => {
    if (filter === 'compulsory') return skill.requirement_type === 'compulsory';
    if (filter === 'preferred') return skill.requirement_type === 'preferred';
    if (filter === 'unassessed') return !skillStatuses[skill.id];
    return true;
  };

  const filteredTech = technicalSkills.filter(filterFn);
  const filteredSoft = softSkills.filter(filterFn);

  const totalCount = technicalSkills.length + softSkills.length;
  const assessedCount = [...technicalSkills, ...softSkills].filter(
    (s) => Boolean(skillStatuses[s.id])
  ).length;

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Interactive Self-Assessment
            </span>
            <h3 className="mt-0.5 text-xl font-bold text-[#0B1F3A]">
              Rate Your Current Skills ({assessedCount}/{totalCount} rated)
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Select <strong>Already Know</strong>, <strong>Learning</strong>, or{' '}
              <strong>Don&apos;t Know</strong> on each skill below to compute your honest skill
              gaps and prioritize your roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {assessedCount < totalCount && (
              <button
                type="button"
                onClick={onMarkRemainingUnknown}
                className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                Mark Unrated as &ldquo;Don&apos;t Know&rdquo;
              </button>
            )}
            {assessedCount > 0 && (
              <button
                type="button"
                onClick={onResetStatuses}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Ratings
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {[
            { id: 'all', label: `All Skills (${totalCount})` },
            {
              id: 'compulsory',
              label: `Compulsory (${
                [...technicalSkills, ...softSkills].filter(
                  (s) => s.requirement_type === 'compulsory'
                ).length
              })`,
            },
            {
              id: 'preferred',
              label: `Preferred (${
                [...technicalSkills, ...softSkills].filter(
                  (s) => s.requirement_type === 'preferred'
                ).length
              })`,
            },
            {
              id: 'unassessed',
              label: `Unrated (${totalCount - assessedCount})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === tab.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Technical Skills Cards */}
      <div className="space-y-4">
        <h4 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
          <Code2 className="h-5 w-5 text-blue-600" />
          Technical Skills ({filteredTech.length})
        </h4>

        {filteredTech.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No technical skills match the selected filter.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredTech.map((skill) => {
              const status = skillStatuses[skill.id] || null;
              return (
                <div
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {skill.category}
                        </span>
                        <h5 className="text-base font-bold text-[#0B1F3A]">{skill.name}</h5>
                      </div>
                      <RequirementBadge type={skill.requirement_type} />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {skill.simple_explanation}
                    </p>

                    <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-800">Why the company needs it: </span>
                      {skill.why_company_needs_it}
                    </div>

                    {skill.beginner_tip && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-blue-50/70 p-3 text-xs leading-relaxed text-blue-900">
                        <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                        <span>
                          <strong>Beginner tip:</strong> {skill.beginner_tip}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3.5">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Your familiarity
                    </div>
                    <StatusSelector
                      skillId={skill.id}
                      currentStatus={status}
                      onSelect={onUpdateSkillStatus}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Soft Skills Cards */}
      <div className="space-y-4">
        <h4 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
          <MessageSquareHeart className="h-5 w-5 text-blue-600" />
          Soft Skills &amp; Work Habits ({filteredSoft.length})
        </h4>

        {filteredSoft.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No soft skills match the selected filter.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {filteredSoft.map((skill) => {
              const status = skillStatuses[skill.id] || null;
              return (
                <div
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-sm font-bold text-[#0B1F3A]">{skill.name}</h5>
                      <RequirementBadge type={skill.requirement_type} />
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {skill.simple_explanation}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      <strong className="text-slate-700">In daily work:</strong>{' '}
                      {skill.how_it_shows_up}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <StatusSelector
                      skillId={skill.id}
                      currentStatus={status}
                      onSelect={onUpdateSkillStatus}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
