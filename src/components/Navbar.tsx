import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_0_20px_rgba(182,0,248,0.1)]">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-max-width mx-auto">
        <div className="text-2xl md:text-3xl font-display font-bold tracking-tighter text-on-surface">
          LaunchPad
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="font-mono-geist text-sm text-tertiary font-bold border-b-2 border-tertiary pb-1" href="#product">
            Product
          </a>
          <a className="font-mono-geist text-sm text-on-surface-variant hover:text-on-surface transition-all duration-300" href="#features">
            Features
          </a>
          <a className="font-mono-geist text-sm text-on-surface-variant hover:text-on-surface transition-all duration-300" href="#pricing">
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-4 md:gap-6">
          <button className="font-mono-geist text-sm text-on-surface-variant hover:text-tertiary transition-all duration-300">
            Login
          </button>
          <button className="cta-gradient px-4 md:px-6 py-2 md:py-2.5 rounded-lg text-white font-mono-geist text-sm transition-transform active:scale-95">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};
