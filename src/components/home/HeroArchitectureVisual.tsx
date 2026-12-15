import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Cctv,
  Cpu,
  Layers,
  Network,
  ShieldCheck,
} from 'lucide-react';

interface SystemLayer {
  id: string;
  division: string;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  summary: string;
  connects: string[];
  outcome: string;
}

const SYSTEM_LAYERS: SystemLayer[] = [
  {
    id: 'software',
    division: 'Division 01 · Software & AI',
    label: 'Custom Platforms & APIs',
    shortLabel: 'Software',
    icon: <Layers className="h-4 w-4" aria-hidden="true" />,
    summary:
      'Role-based web apps, client portals, and resilient REST APIs engineered for your exact operational workflows.',
    connects: ['Customer & Staff Portals', 'ERP / Finance APIs', 'Identity & Access Control'],
    outcome: 'Unified operations with full code ownership',
  },
  {
    id: 'automation',
    division: 'Division 01 · Software & AI',
    label: 'Automation & Applied AI',
    shortLabel: 'Automation & AI',
    icon: <Cpu className="h-4 w-4" aria-hidden="true" />,
    summary:
      'Event-driven workflow automation, AI document intelligence, and hands-on team training aligned to data safety.',
    connects: ['Automated Approvals', 'Document Intelligence', 'Workforce AI Training'],
    outcome: 'Faster turnaround with auditable accuracy',
  },
  {
    id: 'infrastructure',
    division: 'Division 02 · Infrastructure',
    label: 'Hardware & Enterprise Networks',
    shortLabel: 'Hardware & Net',
    icon: <Network className="h-4 w-4" aria-hidden="true" />,
    summary:
      'Genuine workstations, servers, UPS power protection, structured Cat6A/fibre cabling, firewalls, and server rooms.',
    connects: ['Laptops, Servers & UPS', 'LAN / WAN / Wi-Fi & Fibre', 'Managed Firewalls & Racks'],
    outcome: 'Fast, resilient connectivity with zero vendor gaps',
  },
  {
    id: 'smart-systems',
    division: 'Division 02 · Infrastructure',
    label: 'Smart Security & IT Support',
    shortLabel: 'Security & IT',
    icon: <Cctv className="h-4 w-4" aria-hidden="true" />,
    summary:
      'IP CCTV surveillance, biometric access control, smart office systems, workstation deployment, and ongoing IT support.',
    connects: ['IP CCTV & Biometrics', 'Smart Office Integration', 'Deployment & Managed IT'],
    outcome: 'Complete physical & digital operational control',
  },
];

export const HeroArchitectureVisual: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SYSTEM_LAYERS[0].id);
  const activeLayer = SYSTEM_LAYERS.find((l) => l.id === activeId) ?? SYSTEM_LAYERS[0];

  return (
    <div className="relative rounded-2xl border border-white/12 bg-[#0D2545]/85 p-5 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-6">
      {/* Top Architecture Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.16em] text-[#00D4FF]">
            Full-Stack Turnkey IT Architecture
          </span>
          <p className="mt-1 text-xs text-slate-300">
            Select a layer to inspect how Turboworks delivers end-to-end
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-[var(--font-mono)] text-[0.65rem] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          TURNKEY
        </span>
      </div>

      {/* Interactive Layer Selector */}
      <div
        role="tablist"
        aria-label="Turnkey Technology Layers"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {SYSTEM_LAYERS.map((layer) => {
          const isSelected = layer.id === activeId;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(layer.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition-all ${
                isSelected
                  ? 'border-[#00D4FF]/60 bg-[#0066FF]/25 text-white shadow-sm'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              <span className={isSelected ? 'text-[#00D4FF]' : 'text-slate-400'}>
                {layer.icon}
              </span>
              <span className="truncate">{layer.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive System Diagram Panel */}
      <motion.div
        key={activeLayer.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="mt-5 rounded-xl border border-white/10 bg-[#07192E]/90 p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-[var(--font-mono)] text-[0.64rem] uppercase tracking-[0.14em] text-[#00D4FF]">
              {activeLayer.division}
            </span>
            <h3 className="mt-1 text-base font-bold text-white">{activeLayer.label}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {activeLayer.summary}
            </p>
          </div>
        </div>

        {/* Connected Nodes Visual */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          {activeLayer.connects.map((node, index) => (
            <div
              key={node}
              className="relative flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D2545]/75 p-3"
            >
              <span className="font-[var(--font-mono)] text-[0.65rem] text-[#00D4FF]">
                LAYER 0{index + 1}
              </span>
              <span className="mt-2 text-xs font-semibold leading-snug text-white">
                {node}
              </span>
            </div>
          ))}
        </div>

        {/* Outcome Strip */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-[#0066FF]/30 bg-[#0066FF]/12 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-100">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-white">Target Outcome:</strong>{' '}
              {activeLayer.outcome}
            </span>
          </div>
          <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-[#00D4FF] sm:block" aria-hidden="true" />
        </div>
      </motion.div>

      {/* Subtle Technical Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.7rem] text-slate-400">
        <span className="font-[var(--font-mono)]">ASSESS · SUPPLY · INSTALL · ENGINEER · SUPPORT</span>
        <span className="font-[var(--font-mono)] text-slate-300">LAGOS · WEST AFRICA · GLOBAL</span>
      </div>
    </div>
  );
};
