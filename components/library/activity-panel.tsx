"use client";

import Link from "next/link";

interface ActivityPanelProps {
  onUpgradeClick: () => void;
}

export function ActivityPanel({ onUpgradeClick }: ActivityPanelProps) {
  return (
    <aside className="hidden xl:flex fixed right-0 top-14 bottom-0 w-panel-width bg-surface border-l border-outline-variant flex-col p-4 shadow-sm transition-all duration-300">
      <h3 className="text-[10px] font-bold text-on-surface-variant opacity-75 uppercase tracking-[0.2em] mb-4 px-1">
        Recent Insights
      </h3>
      
      <div className="flex flex-col gap-4 overflow-y-auto custom-scrollbar flex-1 pr-1">
        {/* Insight Card 1 */}
        <Link href="/chat">
          <div className="p-3.5 glass-panel rounded-xl hover:border-primary/45 transition-all cursor-pointer group">
            <div className="flex items-start gap-2.5 mb-2">
              <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center text-primary border border-primary/25 flex-shrink-0">
                <span className="material-symbols-outlined text-base">smart_toy</span>
              </div>
              <div className="text-xs font-semibold text-on-surface group-hover:text-primary transition-colors">
                Q3 Summary Ready
              </div>
            </div>
            <p className="text-[11px] text-on-surface-variant/80 leading-relaxed">
              I&apos;ve analyzed &ldquo;Q3 Research Synthesis&rdquo; and extracted 12 key action items.
            </p>
            <div className="mt-3 text-[9px] font-bold text-primary uppercase tracking-widest flex items-center gap-0.5">
              View Summary
              <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
            </div>
          </div>
        </Link>

        {/* Insight Card 2 */}
        <div className="p-3.5 glass-panel rounded-xl border border-outline-variant/30 hover:border-amber-500/40 transition-all cursor-pointer group">
          <div className="flex items-start gap-2.5 mb-2">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20 flex-shrink-0">
              <span className="material-symbols-outlined text-base">warning</span>
            </div>
            <div className="text-xs font-semibold text-on-surface group-hover:text-amber-400 transition-colors">
              Conflict Detected
            </div>
          </div>
          <p className="text-[11px] text-on-surface-variant/80 leading-relaxed">
            Technical Spec V2 conflicts with Roadmap 2024 on API implementation dates.
          </p>
          <div className="mt-3 text-[9px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-0.5">
            Review Discrepancy
            <span className="material-symbols-outlined text-[10px]">arrow_forward</span>
          </div>
        </div>
      </div>

      {/* Storage Indicator */}
      <div className="mt-auto pt-4 border-t border-outline-variant/30">
        <div className="flex justify-between text-[11px] font-semibold text-on-surface-variant opacity-80 mb-2 px-1">
          <span>Storage</span>
          <span className="text-primary font-bold">72%</span>
        </div>
        <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary/50 to-primary w-[72%] rounded-full shadow-[0_0_12px_rgba(125,211,252,0.4)]" />
        </div>
        <button
          onClick={onUpgradeClick}
          className="w-full mt-4 py-2 bg-primary/10 border border-primary/20 text-primary rounded-lg text-[10px] font-bold tracking-wide uppercase hover:bg-primary/20 transition-all cursor-pointer"
        >
          Upgrade Workspace
        </button>
      </div>
    </aside>
  );
}
