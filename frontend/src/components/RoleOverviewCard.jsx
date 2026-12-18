import { BookOpen, Briefcase, CalendarClock, HelpCircle, Users } from 'lucide-react';

export default function RoleOverviewCard({ roleExplanation }) {
  if (!roleExplanation) return null;

  return (
    <div className="space-y-6">
      {/* Main Plain-English Role Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Briefcase className="h-3.5 w-3.5" />
              Role Decoded in Plain English
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#0B1F3A]">
              {roleExplanation.job_title}
            </h2>
            {roleExplanation.company_or_team_context && (
              <p className="mt-1.5 text-sm text-slate-500">
                {roleExplanation.company_or_team_context}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Plain-English Summary */}
          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
              <BookOpen className="h-4 w-4 text-blue-600" />
              What This Role Means in Simple English
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              {roleExplanation.plain_english_summary}
            </p>
          </div>

          {/* What You Actually Do */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
              <Briefcase className="h-4 w-4 text-blue-600" />
              What You Actually Do on the Job
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              {roleExplanation.what_you_actually_do}
            </p>
          </div>
        </div>

        {/* Daily Responsibilities + Who Is Suitable */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
              <CalendarClock className="h-4 w-4 text-blue-600" />
              Typical Daily Responsibilities
            </h3>
            <ul className="mt-3 space-y-2.5">
              {(roleExplanation.typical_daily_responsibilities || []).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[11px] font-bold text-blue-700">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full rounded-xl border border-slate-200 bg-gradient-to-br from-[#0B1F3A] to-[#133362] p-5 text-white">
              <h3 className="flex items-center gap-2 text-sm font-bold text-sky-300">
                <Users className="h-4 w-4" />
                Who Is Suitable for This Role
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-100">
                {roleExplanation.who_is_suitable}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Jargon Glossary */}
      {roleExplanation.jargon_glossary?.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
            <HelpCircle className="h-4 w-4 text-blue-600" />
            Buzzwords &amp; Jargon Translated
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roleExplanation.jargon_glossary.map((entry, idx) => (
              <div
                key={`${entry.term}-${idx}`}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div className="text-sm font-bold text-[#0B1F3A]">{entry.term}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {entry.simple_meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
