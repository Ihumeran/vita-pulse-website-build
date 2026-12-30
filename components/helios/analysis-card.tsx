import type { Analysis } from '@/lib/helios'
import { cn } from '@/lib/utils'

const RISK_STYLE: Record<Analysis['riskLevel'], string> = {
  low: 'bg-clearance/15 text-clearance',
  moderate: 'bg-drift/15 text-drift',
  high: 'bg-drift/20 text-drift',
  critical: 'bg-occlusion/20 text-occlusion',
}

const ACTION_LABEL: Record<Analysis['doseCoreRecommendation']['action'], string> = {
  hold: 'Hold — do not release',
  standby: 'Standby',
  propose_release: 'Propose release (awaits 2nd key)',
}

export function AnalysisCard({ analysis }: { analysis: Analysis }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <span className={cn('rounded-full px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest', RISK_STYLE[analysis.riskLevel])}>
          {analysis.riskLevel} risk
        </span>
        <span className="text-xs text-white/50">DoseCore: {ACTION_LABEL[analysis.doseCoreRecommendation.action]}</span>
      </div>
      <p className="text-pretty leading-relaxed text-white/85">{analysis.summary}</p>

      {analysis.suspectedConditions.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/45">Suspected conditions</h3>
          <ul className="flex flex-col gap-2">
            {analysis.suspectedConditions.map((c) => (
              <li key={c.name} className="flex flex-col gap-0.5 rounded-xl border border-white/10 p-3">
                <span className="flex items-center justify-between text-sm font-medium">
                  {c.name}
                  <span className="font-mono text-[10px] uppercase text-white/50">{c.likelihood}</span>
                </span>
                <span className="text-sm leading-relaxed text-white/60">{c.rationale}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/45">DoseCore rationale</h3>
        <p className="text-sm leading-relaxed text-white/70">{analysis.doseCoreRecommendation.rationale}</p>
        {analysis.doseCoreRecommendation.contraindications.length > 0 && (
          <ul className="flex flex-col gap-1 text-sm text-occlusion">
            {analysis.doseCoreRecommendation.contraindications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
      </div>

      {analysis.clinicianActions.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-white/45">Clinician actions</h3>
          <ol className="flex flex-col gap-1.5 text-sm text-white/80">
            {analysis.clinicianActions.map((a, i) => (
              <li key={a} className="flex gap-2">
                <span className="font-mono text-white/40">{i + 1}.</span>
                {a}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}
