"use client";

export function FeaturesBento() {
  return (
    <section id="features" className="py-16 bg-surface-container-low">
      <div className="max-w-max-content-width mx-auto px-4">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-on-background mb-1">Engineered for Precision</h2>
          <p className="text-xs text-on-surface-variant">
            Powerful tools built into a seamless, distraction-free interface.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Large Feature */}
          <div className="md:col-span-2 bg-surface p-6 rounded-lg border border-outline hover:border-primary transition-colors group relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                  smart_toy
                </span>
                <span className="text-[10px] font-bold tracking-wider text-primary">AI Chat Assistant</span>
              </div>
              <h3 className="text-sm font-bold mb-2">Context-Aware Analysis</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mb-6 leading-relaxed">
                Our AI doesn&apos;t just read; it understands hierarchy, tone, and technical nuances across thousands of pages.
              </p>
            </div>
            {/* Abstract Visual */}
            <div className="absolute bottom-0 right-0 w-1/3 h-full opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="flex flex-col gap-1.5 p-3">
                <div className="h-1.5 w-full bg-primary rounded" />
                <div className="h-1.5 w-2/3 bg-primary rounded" />
                <div className="h-1.5 w-full bg-primary rounded" />
              </div>
            </div>
          </div>
          {/* Small Feature 1 */}
          <div className="bg-surface p-6 rounded-lg border border-outline hover:border-primary transition-colors">
            <span className="material-symbols-outlined text-primary mb-4 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
            <h3 className="text-sm font-bold mb-2">Secure Library</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              SOC2 Type II compliant storage with end-to-end encryption for all your sensitive documents.
            </p>
          </div>
          {/* Small Feature 2 */}
          <div className="bg-surface p-6 rounded-lg border border-outline hover:border-primary transition-colors">
            <span className="material-symbols-outlined text-primary mb-4 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              ink_highlighter
            </span>
            <h3 className="text-sm font-bold mb-2">Precision Editing</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Make pixel-perfect structural edits directly within PDFs with intelligent AI layout reconstruction.
            </p>
          </div>
          {/* Small Feature 3 */}
          <div className="md:col-span-2 bg-primary-container p-6 rounded-lg text-on-primary-container overflow-hidden relative">
            <div className="relative z-10">
              <span className="material-symbols-outlined text-on-primary-container mb-4 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                speed
                  </span>
              <h3 className="text-sm font-bold mb-2">One-Click Export</h3>
              <p className="text-xs opacity-90 max-w-sm leading-relaxed">
                Seamlessly push your findings into Slack, Notion, or download as a professionally formatted report in seconds.
              </p>
              <button className="mt-4 bg-white/10 hover:bg-white/20 border border-white/25 text-white px-4 py-1.5 rounded text-xs font-semibold cursor-pointer">
                Explore Integrations
              </button>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
