import React from 'react';
import { Globe, Mail, Share2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md px-margin-mobile md:px-margin-desktop py-20 max-w-max-width mx-auto">
        <div className="col-span-1">
          <div className="text-2xl font-display font-semibold text-on-surface mb-6">
            LaunchPad
          </div>
          <p className="text-on-surface-variant font-body text-sm md:text-base opacity-80 leading-relaxed">
            Pioneering the digital frontier of aerospace operations. Built for the next 100 years of exploration.
          </p>
        </div>
        <div className="md:pl-12">
          <h5 className="font-mono-geist text-sm text-secondary mb-6 tracking-widest uppercase font-semibold">
            Ecosystem
          </h5>
          <ul className="space-y-4 font-body text-sm md:text-base">
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#api">
                API Reference
              </a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#docs">
                Documentation
              </a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#sdk">
                Uplink SDK
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="font-mono-geist text-sm text-secondary mb-6 tracking-widest uppercase font-semibold">
            Resources
          </h5>
          <ul className="space-y-4 font-body text-sm md:text-base">
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#news">
                Space News
              </a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#partners">
                Partnerships
              </a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#dashboard">
                Telemetry Dashboard
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="font-mono-geist text-sm text-secondary mb-6 tracking-widest uppercase font-semibold">
            Legal
          </h5>
          <ul className="space-y-4 font-body text-sm md:text-base">
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#privacy">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#terms">
                Terms of Service
              </a>
            </li>
            <li>
              <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#security">
                Security
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant text-xs font-mono-geist opacity-60">
          © 2026 LaunchPad Aerospace. All orbits reserved.
        </p>
        <div className="flex gap-6">
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#globe">
            <Globe className="w-5 h-5" />
          </a>
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#email">
            <Mail className="w-5 h-5" />
          </a>
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#share">
            <Share2 className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
