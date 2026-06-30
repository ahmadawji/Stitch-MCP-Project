import React from 'react';
import { Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <header className="relative pt-40 pb-32 px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="hero-glow absolute inset-0 -z-10"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-tertiary/30 bg-tertiary/10 mb-8 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-tertiary"></span>
          <span className="font-mono-geist text-xs text-tertiary tracking-widest uppercase">
            Mission V-01 Live
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-7xl mb-8 tracking-tight font-bold leading-tight">
          Launch Your Vision <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-tertiary">
            Into Orbit
          </span>
        </h1>
        <p className="font-body text-base md:text-lg text-on-primary-container max-w-2xl mx-auto mb-12">
          The next-generation orbital operating system. Deploy, monitor, and scale aerospace software with surgical precision across thousands of satellite nodes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="cta-gradient px-8 md:px-10 py-3.5 md:py-4 rounded-xl text-white font-mono-geist text-sm shadow-[0_0_30px_rgba(182,0,248,0.3)] w-full sm:w-auto">
            Get Started Now
          </button>
          <button className="bg-surface-container-high hover:bg-surface-bright px-8 md:px-10 py-3.5 md:py-4 rounded-xl border border-outline-variant/30 transition-colors flex items-center justify-center gap-2 text-on-background w-full sm:w-auto">
            <Play className="w-5 h-5 text-tertiary" />
            <span className="font-mono-geist text-sm">View Demo</span>
          </button>
        </div>
      </div>
    </header>
  );
};
