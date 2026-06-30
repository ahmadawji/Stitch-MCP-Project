import React from 'react';
import { Rocket, Satellite, Globe, Compass } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-16 border-y border-outline-variant/10 bg-surface-container-lowest/50">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <p className="font-mono-geist text-xs text-on-primary-container/60 mb-10 tracking-[0.2em] uppercase">
          Pioneering with Industry Leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex items-center gap-3 text-on-surface">
            <Rocket className="w-8 h-8 text-secondary" />
            <span className="font-display text-xl md:text-2xl font-semibold">AstroSys</span>
          </div>
          <div className="flex items-center gap-3 text-on-surface">
            <Satellite className="w-8 h-8 text-tertiary" />
            <span className="font-display text-xl md:text-2xl font-semibold">OrbitalX</span>
          </div>
          <div className="flex items-center gap-3 text-on-surface">
            <Globe className="w-8 h-8 text-primary" />
            <span className="font-display text-xl md:text-2xl font-semibold">TerraSat</span>
          </div>
          <div className="flex items-center gap-3 text-on-surface">
            <Compass className="w-8 h-8 text-secondary" />
            <span className="font-display text-xl md:text-2xl font-semibold">DeepVoid</span>
          </div>
        </div>
      </div>
    </section>
  );
};
