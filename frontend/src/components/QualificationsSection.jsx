import { Award, CheckCircle2, Sparkles } from 'lucide-react';

export default function QualificationsSection({ qualifications = [] }) {
  if (!qualifications.length) return null;

  const compulsory = qualifications.filter((q) => q.requirement_type === 'compulsory');
  const preferred = qualifications.filter((q) => q.requirement_type === 'preferred');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Qualification Breakdown
          </span>
          <h3 className="mt-0.5 text-xl font-bold text-[#0B1F3A]">
            Mandatory vs. Preferred Qualifications
          </h3>
        </div>
        <span className="text-xs text-slate-500">
          Don&apos;t self-reject over preferred items—focus on mandatory ones first.
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Mandatory Qualifications */}
        <div className="rounded-xl border border-rose-200/80 bg-rose-50/30 p-5">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-rose-900">
              <CheckCircle2 className="h-4 w-4 text-rose-600" />
              Mandatory (Must-Have)
            </h4>
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
              {compulsory.length} items
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {compulsory.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-rose-100 bg-white p-3.5 shadow-2xs"
              >
                <div className="text-sm font-semibold text-slate-900">{item.text}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.student_friendly_note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Preferred Qualifications */}
        <div className="rounded-xl border border-sky-200/80 bg-sky-50/40 p-5">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-sm font-bold text-sky-950">
              <Award className="h-4 w-4 text-blue-600" />
              Preferred (Bonus / Nice-to-Have)
            </h4>
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
              {preferred.length} items
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {preferred.length > 0 ? (
              preferred.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs"
                >
                  <div className="text-sm font-semibold text-slate-900">{item.text}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.student_friendly_note}
                  </p>
                </div>
              ))
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-sky-100 bg-white p-4 text-xs text-slate-600">
                <Sparkles className="h-4 w-4 text-blue-500" />
                No separate bonus qualifications were listed—everything focuses on core readiness.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
