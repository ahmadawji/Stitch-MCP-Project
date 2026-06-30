import React from 'react';
import { CheckCircle } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 bg-surface-container-low/30 relative">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-on-surface">
            Fleet-Scale Pricing
          </h2>
          <p className="text-on-surface-variant font-body text-base md:text-lg">
            Choose the orbit that fits your mission parameters.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Orbital Tier */}
          <div className="glass-card p-10 rounded-[2rem] border border-outline-variant/20 flex flex-col hover:border-tertiary/40 transition-all duration-300">
            <div className="mb-8">
              <span className="font-mono-geist text-xs text-tertiary uppercase tracking-widest">
                Entry Tier
              </span>
              <h4 className="font-display text-2xl md:text-3xl font-semibold text-on-surface mt-2">
                Orbital
              </h4>
            </div>
            <div className="mb-10">
              <span className="text-5xl font-bold text-on-surface">$299</span>
              <span className="text-on-surface-variant text-sm font-mono-geist ml-1">/node/mo</span>
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-tertiary shrink-0" />
                <span>Up to 5 Satellites</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-tertiary shrink-0" />
                <span>Standard Telemetry</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-tertiary shrink-0" />
                <span>Community Support</span>
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl border border-outline-variant hover:bg-surface-bright text-on-surface transition-colors font-mono-geist text-sm">
              Deploy Now
            </button>
          </div>

          {/* Lunar Tier (Recommended) */}
          <div className="glass-card p-10 rounded-[2rem] border-2 border-secondary relative overflow-hidden flex flex-col scale-100 lg:scale-105 shadow-[0_0_40px_rgba(182,0,248,0.15)] hover:border-secondary transition-all duration-300">
            <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-4 py-1 font-mono-geist text-xs rounded-bl-xl font-bold">
              POPULAR
            </div>
            <div className="mb-8">
              <span className="font-mono-geist text-xs text-secondary uppercase tracking-widest">
                Advanced Ops
              </span>
              <h4 className="font-display text-2xl md:text-3xl font-semibold text-on-surface mt-2">
                Lunar
              </h4>
            </div>
            <div className="mb-10">
              <span className="text-5xl font-bold text-on-surface">$899</span>
              <span className="text-on-surface-variant text-sm font-mono-geist ml-1">/node/mo</span>
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="flex items-center gap-3 text-on-surface text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                <span>Unlimited Satellites</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                <span>High-Res Telemetry</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                <span>Autonomous Avoidance</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                <span>Priority Support</span>
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl cta-gradient text-white font-mono-geist text-sm shadow-lg">
              Start Mission
            </button>
          </div>

          {/* Interstellar Tier */}
          <div className="glass-card p-10 rounded-[2rem] border border-outline-variant/20 flex flex-col hover:border-primary/40 transition-all duration-300">
            <div className="mb-8">
              <span className="font-mono-geist text-xs text-on-surface-variant uppercase tracking-widest">
                Enterprise
              </span>
              <h4 className="font-display text-2xl md:text-3xl font-semibold text-on-surface mt-2">
                Interstellar
              </h4>
            </div>
            <div className="mb-10">
              <span className="text-5xl font-bold text-on-surface">Custom</span>
              <span className="text-on-surface-variant text-sm font-mono-geist ml-1">/fleet</span>
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              <li className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-on-surface-variant shrink-0" />
                <span>Custom Orbitals</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-on-surface-variant shrink-0" />
                <span>Dedicated Hardware Node</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-on-surface-variant shrink-0" />
                <span>White-glove Ops</span>
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl border border-outline-variant hover:bg-surface-bright text-on-surface transition-colors font-mono-geist text-sm">
              Contact Command
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
