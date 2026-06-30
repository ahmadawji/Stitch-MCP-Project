import React from 'react';
import { HelpCircle } from 'lucide-react';

export const BentoCTA: React.FC = () => {
  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
        {/* Large call to action card */}
        <div className="md:col-span-8 glass-card p-8 md:p-12 rounded-[2.5rem] flex flex-col justify-center relative overflow-hidden min-h-[400px] hover:border-secondary/30 transition-all duration-300">
          <div 
            className="absolute inset-0 opacity-20 bg-cover bg-center -z-10" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCizn6gDiTzbFEAup-Bs2QoL-8hD0KIYki56RyKxUD5J793zsg-tcql6E7fgNeSGlniQ-XYYhVODPHfHQ_72OJsEUBwpe2hnaIsyaIXW30MzWMbt268tFoTqu-tzouf91U3iET2iN-WbgFDfAxnHe9MLjuEf73S6HVmXbTR9gwqiPS1j9-rTBWR5lnfh9xjt_vKuQPvmOYXlqyLF7RA8Df52P_4oAghzN-KTtIKUMamy3AoA0R-vZKZEJmtRT59obmbcQHUN3zCEyw')` 
            }}
          ></div>
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 max-w-lg leading-tight text-on-surface">
              Ready to reach escape velocity?
            </h2>
            <p className="font-body text-base md:text-lg text-on-surface-variant mb-10 max-w-md">
              Our engineers are standing by to help you migrate your legacy constellation to the LaunchPad platform.
            </p>
            <div>
              <button className="cta-gradient px-8 md:px-12 py-4 md:py-5 rounded-2xl text-white font-mono-geist text-base md:text-lg font-bold shadow-lg">
                Schedule a Launch
              </button>
            </div>
          </div>
        </div>

        {/* Small ground control support card */}
        <div className="md:col-span-4 glass-card p-8 md:p-12 rounded-[2.5rem] flex flex-col items-center justify-center text-center border-tertiary/20 hover:border-tertiary/50 transition-all duration-300">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-tertiary/10 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(0,220,230,0.2)]">
            <HelpCircle className="w-10 h-10 md:w-12 md:h-12 text-tertiary" />
          </div>
          <h3 className="font-display text-xl md:text-2xl font-semibold mb-4 text-on-surface">
            24/7 Ground Control
          </h3>
          <p className="text-on-surface-variant font-body text-sm md:text-base leading-relaxed">
            Real human support for critical mission interventions, anytime, anywhere.
          </p>
        </div>
      </div>
    </section>
  );
};
