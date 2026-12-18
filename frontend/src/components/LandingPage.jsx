import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileSearch,
  Layers,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const FEATURES = [
  {
    icon: FileSearch,
    title: 'Plain-English Role Decoder',
    description:
      'Translates dense corporate job descriptions and unfamiliar buzzwords into what you will actually build and do every day.',
  },
  {
    icon: Layers,
    title: 'Compulsory vs. Preferred Split',
    description:
      'Separates non-negotiable core requirements from bonus nice-to-haves so you stop feeling discouraged by wishlist postings.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Skill-Gap Assessment',
    description:
      'Rate every skill as Already Know, Learning, or Don’t Know—with transparent coverage math and zero misleading job guarantees.',
  },
  {
    icon: ListChecks,
    title: 'Ordered Beginner Roadmap',
    description:
      'Generates a step-by-step study plan with estimated hours, mini-tasks, and an interactive checklist saved in your browser.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Paste Any Job or Internship',
    description:
      'Drop in a full posting—or click one button to load a realistic Software Development Intern sample.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Decode Roles & Requirements',
    description:
      'Gemini AI extracts technical skills, soft skills, jargon meanings, and compulsory vs. preferred qualifications.',
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Mark What You Know',
    description:
      'Tag each skill honestly as Already Know, Learning, or Don’t Know to reveal your exact priority gaps.',
  },
  {
    step: '04',
    icon: BookOpenCheck,
    title: 'Follow & Track Your Plan',
    description:
      'Work through an ordered learning roadmap with interactive checklists that persist automatically.',
  },
];

export default function LandingPage({ onStartDecoding, onLoadSampleAndDecode }) {
  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-fade-slide-up">
      {/* Hero Section */}
      <section className="navy-hero-gradient relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 text-xs font-semibold text-blue-200 backdrop-blur-sm">
              <Compass className="h-3.5 w-3.5 text-sky-300" />
              Built for Students, Fresh Graduates &amp; First-Time Interns
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Stop Guessing What Job Descriptions Actually Mean.
            </h1>

            <p className="mt-4 text-lg font-semibold text-sky-300">
              Decode the Job. Discover Your Skills. Build Your Future.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              JOB SKILL DECODER turns intimidating tech postings into clear plain-English explanations,
              identifies compulsory vs. preferred skills, reveals your personal skill gaps, and builds a
              step-by-step learning checklist tailored to where you are right now.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartDecoding}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0B1F3A]"
              >
                <span>Decode a Job Description</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                <span>Explore How It Works</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-blue-200/90">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sky-400" />
                No signup required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sky-400" />
                Sample Intern JD included
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sky-400" />
                Progress saved locally
              </span>
            </div>
          </div>

          {/* Right Product Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/95 p-5 text-slate-900 shadow-2xl backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    Decoded Role Preview
                  </span>
                  <h2 className="mt-0.5 text-lg font-bold text-[#0B1F3A]">
                    Software Development Intern
                  </h2>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  8 Skills Extracted
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">
                      RESTful APIs (FastAPI / Node.js)
                    </span>
                    <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                      Compulsory
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Server URLs that let web pages fetch and save JSON data.
                  </p>
                  <div className="mt-2.5 flex gap-1.5">
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600">
                      Already Know
                    </span>
                    <span className="rounded-md border border-blue-300 bg-blue-600 px-2 py-1 text-[11px] font-semibold text-white">
                      Learning
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-600">
                      Don&apos;t Know
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">
                      Docker &amp; Cloud Basics
                    </span>
                    <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                      Preferred Bonus
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Nice-to-have after core coding, Git, and API basics are ready.
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#0B1F3A] p-3.5 text-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-sky-300">Next Roadmap Step</span>
                  <span className="text-slate-300">Est. 6–8 hrs</span>
                </div>
                <p className="mt-1 text-sm font-semibold">
                  Build a 4-endpoint CRUD API and push a Pull Request on GitHub
                </p>
              </div>

              <button
                type="button"
                onClick={onLoadSampleAndDecode}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <Sparkles className="h-4 w-4" />
                Try Instant Sample Internship Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Designed Around Students
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Clarity First. Action Plan Second.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Instead of overwhelming you with buzzwords or vague summaries, every screen answers one
            question: &ldquo;What does this role expect, and what should I learn next?&rdquo;
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                4-Step Student Workflow
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B1F3A]">
                How It Works
              </h2>
            </div>
            <button
              type="button"
              onClick={onStartDecoding}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900"
            >
              Start Decoding Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest text-blue-600">
                      STEP {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#0B1F3A]" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
