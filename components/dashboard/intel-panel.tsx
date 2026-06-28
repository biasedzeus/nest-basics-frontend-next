"use client";

import { cn } from "@/components/common/utils";

interface IntelPanelProps {
  isExpanded: boolean;
  onToggle: (val: boolean) => void;
}

export function IntelPanel({ isExpanded, onToggle }: IntelPanelProps) {
  return (
    <div
      className={cn(
        "fixed right-0 top-0 h-full bg-surface border-l border-outline-variant z-40 transition-all duration-300 flex flex-col items-center py-4 shadow-sm",
        isExpanded ? "w-56 px-3" : "w-10 gap-4"
      )}
    >
      {isExpanded ? (
        <div className="w-full flex flex-col h-full">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold text-[10px] uppercase tracking-wider text-primary">Intelligence</span>
            <button
              onClick={() => onToggle(false)}
              className="p-1 text-on-surface-variant hover:text-on-surface rounded hover:bg-surface-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
          <div className="flex-1 space-y-3">
            <div className="p-2.5 bg-surface-container rounded-lg border border-outline-variant/30">
              <h5 className="font-bold text-[11px] mb-1">Coverage</h5>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: "78%" }} />
              </div>
              <span className="text-[9px] text-on-surface-variant block mt-1">78% content analyzed</span>
            </div>
            <div className="p-2.5 bg-surface-container rounded-lg border border-outline-variant/30">
              <h5 className="font-bold text-[11px] mb-0.5">Active Model</h5>
              <span className="text-[11px] text-primary font-semibold block">GetHired-Flash-v2</span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <button
            onClick={() => onToggle(true)}
            className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 transition-all rounded-lg material-symbols-outlined cursor-pointer text-[18px]"
          >
            history
          </button>
          <button
            onClick={() => onToggle(true)}
            className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 transition-all rounded-lg material-symbols-outlined cursor-pointer text-[18px]"
          >
            star
          </button>
          <button
            onClick={() => onToggle(true)}
            className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 transition-all rounded-lg material-symbols-outlined cursor-pointer text-[18px]"
          >
            share
          </button>
          <div
            onClick={() => onToggle(true)}
            className="mt-auto mb-2 p-1.5 cursor-pointer text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 rounded-lg transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </div>
        </>
      )}
    </div>
  );
}
