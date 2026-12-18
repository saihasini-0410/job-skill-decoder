import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';

const STAGES = [
  'Reading responsibilities & translating corporate jargon into plain English...',
  'Extracting technical & soft skills and separating Compulsory vs. Preferred...',
  'Mapping why the team needs each skill in day-to-day work...',
  'Building an ordered, beginner-friendly learning roadmap & checklist...',
];

export default function AnalysisLoader({ usingGemini, jobTitle }) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStageIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 900);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 animate-fade-slide-up">
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Sparkles className="h-7 w-7 animate-pulse" />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-[#0B1F3A]">
          Decoding &ldquo;{jobTitle}&rdquo;
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {usingGemini
            ? 'Analyzing posting with Google Gemini AI...'
            : 'Running structured Demo Mode analysis...'}
        </p>

        <div className="mt-8 space-y-3 text-left">
          {STAGES.map((stage, idx) => {
            const done = idx < stageIndex;
            const active = idx === stageIndex;
            return (
              <div
                key={stage}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all ${
                  active
                    ? 'border-blue-200 bg-blue-50/70 font-medium text-[#0B1F3A]'
                    : done
                    ? 'border-emerald-200/70 bg-emerald-50/50 text-emerald-800'
                    : 'border-slate-100 bg-slate-50/50 text-slate-400'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : active ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-blue-600" />
                ) : (
                  <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300" />
                )}
                <span>{stage}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
