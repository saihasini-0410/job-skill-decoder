import { useState } from 'react';
import { Sparkles, History, ChevronDown, Trash2, Compass } from 'lucide-react';

export default function Navbar({
  activeView,
  onNavigate,
  savedAnalyses,
  activeAnalysisId,
  onSelectSaved,
  onDeleteSaved,
}) {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1F3A] to-[#2563EB] text-white shadow-sm ring-1 ring-blue-500/20 transition-transform group-hover:scale-105">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-[#0B1F3A] text-base sm:text-lg">
                JOB SKILL DECODER
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Decode the Job. Discover Your Skills. Build Your Future.
            </p>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activeView === 'landing'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onNavigate('input')}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activeView === 'input'
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Decode a Job
          </button>
          {savedAnalyses.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                activeView === 'results'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              Results Dashboard
            </button>
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Saved Analyses History Dropdown */}
          {savedAnalyses.length > 0 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setHistoryOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-blue-300 hover:bg-slate-50"
              >
                <History className="h-3.5 w-3.5 text-blue-600" />
                <span className="hidden sm:inline">Saved</span>
                <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                  {savedAnalyses.length}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {historyOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setHistoryOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Decoded Job History (Local)
                    </div>
                    <div className="max-h-64 space-y-1 overflow-y-auto">
                      {savedAnalyses.map((item) => {
                        const isActive = item.analysis_id === activeAnalysisId;
                        return (
                          <div
                            key={item.analysis_id}
                            className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition ${
                              isActive
                                ? 'bg-blue-50 text-blue-900'
                                : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                onSelectSaved(item.analysis_id);
                                setHistoryOpen(false);
                              }}
                              className="flex-1 text-left"
                            >
                              <div className="font-semibold line-clamp-1">
                                {item.role_explanation?.job_title || 'Untitled Role'}
                              </div>
                              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                                <span>{item.technical_skills?.length || 0} tech skills</span>
                                <span>•</span>
                                <span className="uppercase">{item.mode}</span>
                              </div>
                            </button>
                            <button
                              type="button"
                              title="Remove saved analysis"
                              onClick={() => onDeleteSaved(item.analysis_id)}
                              className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => onNavigate('input')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            <span>Decode a Job</span>
          </button>
        </div>
      </div>
    </header>
  );
}
