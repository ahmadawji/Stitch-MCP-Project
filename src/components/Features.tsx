import React from 'react';
import { Activity, Compass, Cpu } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      title: "Real-time Telemetry",
      description: "Zero-latency data streaming from orbital assets. Visualize system health with sub-millisecond precision using our proprietary uplink protocols.",
      icon: <Activity className="w-8 h-8 text-tertiary" />,
      accentColor: "group-hover:border-tertiary/40",
      glowBg: "bg-tertiary/5 group-hover:bg-tertiary/10",
      gradient: "from-tertiary/40",
    },
    {
      title: "Orbit Optimization",
      description: "AI-driven trajectory planning to minimize fuel consumption and maximize mission duration. Adaptive delta-v calculations for dynamic debris avoidance.",
      icon: <Compass className="w-8 h-8 text-secondary" />,
      accentColor: "group-hover:border-secondary/40",
      glowBg: "bg-secondary/5 group-hover:bg-secondary/10",
      gradient: "from-secondary/40",
    },
    {
      title: "Autonomous Docking",
      description: "Advanced machine vision algorithms for precise rendezvous and proximity operations. Secure, hands-off hardware interfacing for modular assembly.",
      icon: <Cpu className="w-8 h-8 text-on-surface" />,
      accentColor: "group-hover:border-on-surface/40",
      glowBg: "bg-primary/5 group-hover:bg-primary/10",
      gradient: "from-on-surface/40",
    },
  ];

  return (
    <section id="features" className="py-32 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className={`glass-card p-10 rounded-2xl group hover:scale-[1.02] transition-all duration-500 relative overflow-hidden ${feature.accentColor}`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-16 -mt-16 transition-colors ${feature.glowBg}`}></div>
            <div className="w-14 h-14 rounded-xl bg-surface-container-high border border-outline-variant/30 flex items-center justify-center mb-8">
              {feature.icon}
            </div>
            <h3 className="font-display text-2xl mb-4 font-semibold text-on-surface">
              {feature.title}
            </h3>
            <p className="text-on-surface-variant font-body text-sm md:text-base leading-relaxed">
              {feature.description}
            </p>
            <div className={`mt-8 h-px bg-gradient-to-r ${feature.gradient} to-transparent`}></div>
          </div>
        ))}
      </div>
    </section>
  );
};
