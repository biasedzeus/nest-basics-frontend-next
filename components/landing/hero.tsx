"use client";

import Link from "next/link";

interface HeroProps {
  onWatchDemo: () => void;
}

export function Hero({ onWatchDemo }: HeroProps) {
  return (
    <div className="text-center lg:text-left">
      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-primary mb-4 border border-primary/20">
        <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">New: PDF Editing v2.0</span>
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-background mb-4 leading-tight">
        Turn Resumes into <span className="text-primary">Job Offers</span>
      </h1>
      <p className="text-xs sm:text-sm text-on-surface-variant mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed">
        Upload your resume, tailor your CV in real-time for any job post, and perform intelligent career edits with GetHired&apos;s workspace. Built for job seekers, career coaches, and high-velocity applicants.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
        <Link href="/dashboard" className="w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-primary text-on-primary px-6 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 hover:shadow-md hover:shadow-primary/15 transition-all cursor-pointer">
            Get Started Free
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </Link>
        <button
          onClick={onWatchDemo}
          className="w-full sm:w-auto bg-surface text-on-surface border border-outline px-6 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container-low transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">play_circle</span>
          Watch Demo
        </button>
      </div>
      <div className="mt-6 flex items-center justify-center lg:justify-start gap-3 text-on-surface-variant">
        <div className="flex -space-x-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-6 h-6 rounded-full border border-white object-cover"
            alt="User headshot"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdqkih1wEf6q6u21uEWOS6k0N2Tw2qScTh7Yast5XKNnIqKcvvvL7xVRk7ByI02SnbWWDHpaTCsqfkxQ5LVDkcxVRSGRBFZtFJX91A5DEYR8P2S5SEoEIkHqvm24h5xbZt1OxXHMQP5j8HykqL1NM5A9w20zhi_fEPaLtqJrq5xuZmowhVyIKdJDZLmoLudzj-pHse4zACFd6Ea30mC4s-6yiaAjjyAmRUuldCoLA5-njFLE6LFtd6IgMJ0YEUTY1sIDLNs_Yc8i_G"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-6 h-6 rounded-full border border-white object-cover"
            alt="User headshot"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD9YVVcoa68WBPRLMfQHvRPBDSuxf1rdz_ZcrA1y5Tp4_m-igHXm2f1ZAj8zhkps2JHVd2WIZlHIkgRGACmO8H123zn2-K371-RcxrGLU6I3l2YLBbN3ZmKKiVZeDmdFDxiYal4r6aFEreHk8oOWmbmKQwQ8Ec889mn5VQvC1-hUugy5vH7NGuljxVQLrsP_HBG7dgTWu504U5saWx9-AncwLGGZtmW6QnokdOvicIU7ZE0qivPaWTPv0iVR_WeiycKFYFU_zh1Ghk"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-6 h-6 rounded-full border border-white object-cover"
            alt="User headshot"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmpiVK8lNqjf9FhzXjx5m2aN6CxxNRMPFgz4IBSKjTXsQ_Gb-fyFJXCMHiyeX2M8i_RM1vMcMPM9wjhnGdpjxPfiIvgaW2qJvNM7p-dKU0aZ6-UuYtsclvo0DU4OHt-jAITqjx9Fnsw8MUxYbnhkMgq0H58aZCsMKaGNwWif2nKgwiQD8erbcGybuCqXkD0d8ynUlUQYJAsYJxLry6HR7PSOQcScauN-HxmA2oAAOj_KXQlUtQwFFEFbK3HsITrhAzAbW3iHX1Dh6j"
          />
        </div>
        <span className="text-[11px] font-medium">Joined by 10k+ professionals this week</span>
      </div>
    </div>
  );
}
