import { ArrowUpRight, BellRing, FileText, TrendingUp } from "lucide-react";
import { ForgotPasswordForm } from "@/components/forgot-password-form";

export function ForgotPasswordPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col p-6 md:p-10">
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <ForgotPasswordForm />
          </div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-zinc-100 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-300" />

        <div
          aria-hidden
          className="animate-drift-a absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand/20 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-drift-b absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-zinc-400/40 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-drift-c absolute -bottom-40 left-1/4 h-[26rem] w-[26rem] rounded-full bg-brand-200/40 blur-3xl"
        />

        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full text-zinc-500 opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="fp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fp-grid)" />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="relative h-[520px] w-[520px]">
            <div className="animate-float-card-a absolute left-0 top-8 w-60 rounded-xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Total AUM
                </p>
                <TrendingUp className="h-3.5 w-3.5 text-brand" />
              </div>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">₹2,110 Cr</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs">
                <ArrowUpRight className="h-3 w-3 text-emerald-600" />
                <span className="font-medium text-emerald-600">+4.2%</span>
                <span className="text-zinc-500">vs. last month</span>
              </div>
              <div className="mt-4 flex h-10 items-end gap-1.5">
                <span className="animate-bar-1 w-2 rounded-sm bg-brand/30" />
                <span className="animate-bar-2 w-2 rounded-sm bg-brand/50" />
                <span className="animate-bar-3 w-2 rounded-sm bg-brand/70" />
                <span className="animate-bar-4 w-2 rounded-sm bg-brand/80" />
                <span className="animate-bar-5 w-2 rounded-sm bg-brand" />
              </div>
            </div>

            <div className="animate-float-card-b absolute right-0 top-0 w-64 rounded-xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Engagement
                  </p>
                  <p className="text-base font-semibold text-zinc-900">76 score</p>
                </div>
                <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-medium text-brand">
                  Live
                </span>
              </div>
              <svg viewBox="0 0 200 60" className="mt-3 h-14 w-full">
                <defs>
                  <linearGradient id="fp-sparkfill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CC4A48" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#CC4A48" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,45 L25,40 L50,42 L75,28 L100,32 L125,20 L150,24 L175,12 L200,16 L200,60 L0,60 Z"
                  fill="url(#fp-sparkfill)"
                />
                <path
                  d="M0,45 L25,40 L50,42 L75,28 L100,32 L125,20 L150,24 L175,12 L200,16"
                  fill="none"
                  stroke="#CC4A48"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="320"
                  className="animate-sparkline"
                />
              </svg>
            </div>

            <div className="animate-float-card-c absolute bottom-16 left-8 w-72 rounded-xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
                  Stocks
                </span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                  Buy
                </span>
              </div>
              <p className="mt-2 text-sm font-medium leading-snug text-zinc-900">
                Reliance Industries — refining cycle peaks, retail still ramps
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                We see 18% upside led by Jio ARPU and retail SSSG.
              </p>
              <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
                <span>Vikram Shah</span>
                <span>12 May 2026</span>
              </div>
            </div>

            <div className="animate-float-card-d absolute bottom-32 right-2 flex items-center gap-3 rounded-full border border-white/60 bg-white/90 py-2.5 pl-3 pr-5 shadow-xl backdrop-blur">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-brand/10">
                <BellRing className="h-3.5 w-3.5 text-brand" />
                <span className="animate-pulse-dot absolute right-0 top-0 h-2 w-2 rounded-full bg-brand" />
              </span>
              <div className="text-xs leading-tight">
                <p className="font-medium text-zinc-900">Client opened your report</p>
                <p className="text-[10px] text-zinc-500">Vikrant Singh · 2 min ago</p>
              </div>
            </div>

            <div className="animate-float-card-b absolute bottom-2 right-12 w-44 rounded-xl border border-white/60 bg-white/90 p-4 shadow-xl backdrop-blur">
              <div className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-brand" />
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Shared today
                </p>
              </div>
              <p className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-900">23</p>
              <p className="mt-0.5 text-[10px] text-zinc-500">71% open rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
