"use client";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-surface">
      <div className="max-w-max-content-width mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-on-background mb-2">How GetHired Works</h2>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto">
            From raw data to actionable intelligence in three simple steps.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant/40 -translate-y-1/2 z-0" />
          
          {/* Step 1 */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-xl bg-surface border border-outline shadow-md flex items-center justify-center mb-4 group hover:bg-primary transition-colors duration-300">
              <span className="material-symbols-outlined text-[28px] text-primary group-hover:text-on-primary">
                cloud_upload
              </span>
            </div>
            <h3 className="text-sm font-bold mb-1.5">1. Upload</h3>
            <p className="text-xs text-on-surface-variant px-4">
              Securely upload PDFs, Docs, or text files to your private encrypted library.
            </p>
          </div>
          
          {/* Step 2 */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-xl bg-surface border border-outline shadow-md flex items-center justify-center mb-4 group hover:bg-primary transition-colors duration-300">
              <span className="material-symbols-outlined text-[28px] text-primary group-hover:text-on-primary">
                chat_bubble
              </span>
            </div>
            <h3 className="text-sm font-bold mb-1.5">2. Chat</h3>
            <p className="text-xs text-on-surface-variant px-4">
              Ask complex questions, summarize findings, and extract key data points instantly.
            </p>
          </div>
          
          {/* Step 3 */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-xl bg-surface border border-outline shadow-md flex items-center justify-center mb-4 group hover:bg-primary transition-colors duration-300">
              <span className="material-symbols-outlined text-[28px] text-primary group-hover:text-on-primary">
                edit_document
              </span>
            </div>
            <h3 className="text-sm font-bold mb-1.5">3. Edit & Export</h3>
            <p className="text-xs text-on-surface-variant px-4">
              Apply AI-suggested edits and export your refined intelligence with one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
