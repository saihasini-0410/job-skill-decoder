import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Info,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export default function SkillGapPanel({
  gapSummary,
  onGenerateRoadmap,
  isRefiningRoadmap,
}) {
  const {
    totalCount,
    assessedCount,
    compulsoryTotal,
    knownCompulsoryCount,
    learningCompulsoryCount,
    unknownCompulsoryCount,
    unassessedCompulsoryCount,
    weightedCompulsoryPoints,
    compulsoryCoveragePercent,
    urgentGaps,
    inProgressCompulsory,
    preferredGaps,
    strengths,
  } = gapSummary;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Personalized Skill-Gap Analysis
          </span>
          <h3 className="mt-0.5 text-xl font-bold text-[#0B1F3A]">
            Where You Stand &amp; What to Learn First
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {assessedCount === 0
              ? 'Select Already Know, Learning, or Don’t Know on the skills above to map your personal study priorities.'
              : `Assessed ${assessedCount} of ${totalCount} extracted skills. Gaps are automatically sorted by Compulsory vs. Preferred priority.`}
          </p>
        </div>

        <button
          type="button"
          onClick={onGenerateRoadmap}
          disabled={isRefiningRoadmap}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          <span>
            {isRefiningRoadmap
              ? 'Personalizing Roadmap...'
              : 'Build Personalized Roadmap from My Ratings'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Explainable Compulsory Skill Coverage Bar */}
      <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-slate-50 to-blue-50/50 p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
              <Calculator className="h-4 w-4 text-blue-600" />
              Compulsory Skill Coverage (Self-Assessed)
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {knownCompulsoryCount} known (×1.0) + {learningCompulsoryCount} learning (×0.5) out of{' '}
              {compulsoryTotal} compulsory skills
              {unassessedCompulsoryCount > 0
                ? ` (${unassessedCompulsoryCount} unrated counted as 0)`
                : ''}
            </p>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#0B1F3A]">
              {assessedCount === 0 ? '—' : `${compulsoryCoveragePercent}%`}
            </span>
            <span className="text-xs font-medium text-slate-500">
              ({weightedCompulsoryPoints.toFixed(1)} / {compulsoryTotal})
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#2563EB] transition-all duration-500"
            style={{ width: `${assessedCount === 0 ? 0 : compulsoryCoveragePercent}%` }}
          />
        </div>

        {/* Explicit Formula & Non-Guarantee Disclaimer */}
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-blue-100 bg-white/80 px-3.5 py-2.5 text-xs text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <div>
            <strong>Formula:</strong>{' '}
            <code>
              ((Compulsory Known × 1.0) + (Compulsory Learning × 0.5)) ÷ Total Compulsory Skills × 100
            </code>
            . This is a transparent study-planning indicator based on your self-ratings—not an
            arbitrary score or a guarantee of interview selection or job eligibility.
          </div>
        </div>
      </div>

      {/* 4 Priority Buckets */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {/* Priority 1: Compulsory Unknown */}
        <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-rose-900">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              Priority 1: Must-Learn Gaps
            </h4>
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700">
              {unknownCompulsoryCount}
            </span>
          </div>
          <p className="mt-1 text-xs text-rose-800/80">
            Compulsory skills you marked &ldquo;Don&apos;t Know&rdquo; — start here first.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {urgentGaps.length > 0 ? (
              urgentGaps.map((s) => (
                <span
                  key={s.id}
                  className="rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-xs font-semibold text-rose-800"
                >
                  {s.name}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500">
                {assessedCount === 0
                  ? 'Rate skills above to populate.'
                  : 'No compulsory skills marked Don’t Know.'}
              </span>
            )}
          </div>
        </div>

        {/* Priority 2: Compulsory Learning */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-amber-900">
              <Clock className="h-4 w-4 text-amber-600" />
              Priority 2: Consolidate In-Progress
            </h4>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
              {inProgressCompulsory.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-amber-900/80">
            Compulsory skills you&apos;re already learning — solidify with small practice exercises.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {inProgressCompulsory.length > 0 ? (
              inProgressCompulsory.map((s) => (
                <span
                  key={s.id}
                  className="rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-xs font-semibold text-amber-900"
                >
                  {s.name}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500">
                No compulsory skills marked Learning yet.
              </span>
            )}
          </div>
        </div>

        {/* Priority 3: Preferred Bonus */}
        <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-sky-950">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              Priority 3: Competitive Edge (Preferred)
            </h4>
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-700">
              {preferredGaps.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-sky-900/80">
            Bonus skills to explore after covering your compulsory core.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {preferredGaps.length > 0 ? (
              preferredGaps.map((s) => (
                <span
                  key={s.id}
                  className="rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-sky-900"
                >
                  {s.name}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500">
                No preferred skill gaps flagged yet.
              </span>
            )}
          </div>
        </div>

        {/* Strengths */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-950">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Your Existing Strengths
            </h4>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
              {strengths.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-emerald-900/80">
            Skills you marked &ldquo;Already Know&rdquo; — highlight these on your resume &amp; projects.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {strengths.length > 0 ? (
              strengths.map((s) => (
                <span
                  key={s.id}
                  className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800"
                >
                  {s.name}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-500">
                Skills you mark as Already Know will appear here.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
