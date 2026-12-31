import React from 'react';
import type { SimulationResult } from '../types';
import { AlertOctagon, Snowflake, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface NuclearWinterToggleProps {
  isNuclearWinter: boolean;
  onToggle: (active: boolean) => void;
  result: SimulationResult;
}

export const NuclearWinterToggle: React.FC<NuclearWinterToggleProps> = ({
  isNuclearWinter,
  onToggle,
  result,
}) => {
  return (
    <div
      className={`rounded-xl border p-3.5 sm:p-4.5 transition-colors duration-150 ${
        isNuclearWinter
          ? 'bg-rose-500/[0.04] border-rose-500/30'
          : 'bg-[var(--card-surface)] border-white/[0.06] hover:border-white/[0.1]'
      }`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-3">
          <div
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 border mt-0.5 sm:mt-0 ${
              isNuclearWinter
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                : 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
            }`}
          >
            {isNuclearWinter ? (
              <AlertOctagon className="w-4 h-4 text-rose-400" />
            ) : (
              <Snowflake className="w-4 h-4 text-zinc-400" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white tracking-tight text-balance">
                Macro shock simulation: &lsquo;Nuclear winter&rsquo; mode
              </h3>
              {isNuclearWinter && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-rose-500 text-white whitespace-nowrap">
                  Stress-test active
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed text-pretty">
              Stress-test survival under severe macro shocks: 50% revenue growth penalty & 60-day customer conversion freeze.
            </p>
          </div>
        </div>

        {/* Switch Toggle */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/[0.04]">
          <span className="text-xs text-zinc-400 font-medium">
            {isNuclearWinter ? 'Headwinds active' : 'Normal conditions'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isNuclearWinter}
            onClick={() => onToggle(!isNuclearWinter)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-white/[0.1] transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed ${
              isNuclearWinter ? 'bg-rose-600' : 'bg-zinc-800'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm motion-safe:transition-transform duration-150 ${
                isNuclearWinter ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Survival Prescription Alert */}
      {result.survivalPrescription && (
        <div
          className={`mt-3.5 pt-3 border-t ${
            isNuclearWinter ? 'border-rose-500/20' : 'border-white/[0.04]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {result.isDefaultAlive ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="text-[11px] leading-relaxed">
              <span className="font-semibold text-white mr-1.5 font-medium">
                {result.isDefaultAlive ? 'Resilience diagnostic:' : 'Survival prescription:'}
              </span>
              <span className={result.isDefaultAlive ? 'text-zinc-300' : 'text-amber-200'}>
                {result.survivalPrescription}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
