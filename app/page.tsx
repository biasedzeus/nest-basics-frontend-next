"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Hero } from "@/components/landing/hero";
import { Preview } from "@/components/landing/preview";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturesBento } from "@/components/landing/features-bento";
import { Footer } from "@/components/landing/footer";

export default function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="bg-background text-on-background antialiased overflow-x-hidden min-h-screen relative selection:bg-primary/30">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 z-50 w-full h-14 flex justify-between items-center px-4 sm:px-6 border-b border-outline-variant bg-surface/85 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            work
          </span>
          <span className="font-bold text-base text-primary">GetHired</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a className="text-xs font-semibold text-primary border-b-2 border-primary py-1" href="#">
            Home
          </a>
          <a className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#features">
            Features
          </a>
          <a className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#how-it-works">
            Solutions
          </a>
          <a className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors" href="#pricing">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/dashboard">
            <button className="bg-primary text-on-primary px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer active:opacity-80 transition-all hover:brightness-110">
              Workspace
            </button>
          </Link>
        </div>
      </header>

      <main className="pt-14">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-20 px-4 md:px-6">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary-container/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-surface-container-high/20 rounded-full blur-3xl" />

          <div className="max-w-max-content-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Hero onWatchDemo={() => setDemoOpen(true)} />
            <Preview />
          </div>
        </section>

        {/* Demo Modal using Shadcn Dialog */}
        <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
          <DialogContent className="bg-surface border border-outline max-w-md p-5 rounded-lg shadow-xl text-on-surface">
            <DialogHeader>
              <DialogTitle className="text-base font-bold mb-1">GetHired Interactive Demo</DialogTitle>
            </DialogHeader>
            <div className="aspect-video w-full rounded bg-black flex flex-col items-center justify-center gap-3 text-white p-4 border border-outline-variant">
              <span className="material-symbols-outlined text-[48px] text-primary animate-bounce">auto_awesome</span>
              <p className="text-xs text-center font-medium">Loading Workspace Simulator...</p>
              <Link href="/dashboard" onClick={() => setDemoOpen(false)}>
                <button className="bg-primary text-on-primary px-5 py-2 rounded text-xs font-semibold cursor-pointer">
                  Enter Workspace Directly
                </button>
              </Link>
            </div>
          </DialogContent>
        </Dialog>

        {/* Social Proof */}
        <section className="py-10 bg-surface-container-low">
          <div className="max-w-max-content-width mx-auto px-4">
            <p className="text-center text-[10px] font-bold text-on-secondary-container mb-6 tracking-widest uppercase opacity-70">
              Trusted by innovative teams worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-45 grayscale hover:grayscale-0 transition-all duration-700">
              <span className="font-bold text-sm tracking-tighter">VERTEX</span>
              <span className="font-bold text-sm tracking-tighter">QUARK</span>
              <span className="font-bold text-sm tracking-tighter">NEXUS</span>
              <span className="font-bold text-sm tracking-tighter">PRISM</span>
            </div>
          </div>
        </section>

        <HowItWorks />
        <FeaturesBento />

        {/* Final CTA Section */}
        <section id="pricing" className="py-16 relative overflow-hidden">
          <div className="max-w-max-content-width mx-auto px-4 relative z-10">
            <div className="bg-surface text-on-surface border border-outline rounded-xl p-8 md:p-12 text-center relative overflow-hidden">
              <h2 className="text-2xl font-bold mb-4">Ready to transform your workflow?</h2>
              <p className="text-xs text-on-surface-variant opacity-80 mb-6 max-w-md mx-auto leading-relaxed">
                Join 2,000+ organizations building their intellectual capital with GetHired. Start your 14-day free trial today.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
                <Link href="/dashboard" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto bg-primary text-on-primary px-6 py-2.5 rounded-lg text-xs font-semibold hover:scale-102 transition-transform shadow-md cursor-pointer">
                    Create Free Account
                  </button>
                </Link>
                <button className="w-full sm:w-auto bg-transparent border border-outline px-6 py-2.5 rounded-lg text-xs font-semibold hover:bg-surface-container-high transition-all cursor-pointer">
                  Talk to Sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
