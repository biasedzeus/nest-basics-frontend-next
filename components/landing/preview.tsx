"use client";

export function Preview() {
  return (
    <div className="relative flex items-center justify-center lg:h-[480px] w-full">
      <div className="relative z-10 glass-card p-3 rounded-lg shadow-xl w-full max-w-lg transform hover:scale-[1.01] transition-transform duration-500">
        <div className="flex items-center gap-1.5 mb-3 border-b border-outline-variant pb-2">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <div className="ml-3 h-4 w-32 bg-surface-container rounded-full flex items-center px-2">
            <div className="w-full h-1 bg-outline-variant rounded-full opacity-20" />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-3 space-y-2">
            <div className="h-3 bg-primary-container/20 rounded w-3/4" />
            <div className="h-3 bg-surface-container rounded w-full" />
            <div className="h-3 bg-surface-container rounded w-5/6" />
            <div className="h-3 bg-surface-container rounded w-4/6" />
          </div>
          <div className="col-span-9">
            <div className="bg-surface rounded border border-outline-variant h-60 p-3 relative overflow-hidden">
              <div className="flex justify-between mb-3">
                <div className="h-4.5 w-24 bg-primary/10 rounded" />
                <div className="h-4.5 w-8 bg-surface-container rounded" />
              </div>
              <div className="space-y-3">
                <div className="h-2 bg-surface-container-low rounded w-full" />
                <div className="h-2 bg-surface-container-low rounded w-11/12" />
                <div className="h-14 bg-primary-container/5 rounded border border-primary/10 flex items-center justify-center">
                  <span className="text-primary text-[10px] font-bold animate-pulse">AI Analyzing Document...</span>
                </div>
                <div className="h-2 bg-surface-container-low rounded w-full" />
              </div>
              {/* Float Chat */}
              <div className="absolute bottom-3 right-3 w-32 bg-surface border border-primary/20 rounded shadow-lg p-2.5 transform translate-y-1">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="material-symbols-outlined text-primary text-[12px]">chat</span>
                  <span className="text-[9px] font-bold text-on-surface">GetHired</span>
                </div>
                <div className="h-1 bg-primary-container/40 rounded w-full mb-1" />
                <div className="h-1 bg-primary-container/40 rounded w-3/5" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Decorative back elements */}
      <div className="absolute -top-6 -right-6 w-48 h-48 border border-primary/5 rounded-full animate-pulse" />
      <div className="absolute -bottom-10 -left-6 w-56 h-56 border border-secondary/5 rounded-full" />
    </div>
  );
}
