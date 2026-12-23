import {Cat, Dog} from 'lucide-react';
import {
  ALERT_LEVELS,
  ALERT_ORDER,
  type AlertLevel,
  type LocalProfile,
} from '../data/alerts';

interface PetsViewProps {
  level: AlertLevel;
  onChangeLevel: (next: AlertLevel) => void;
  profile: LocalProfile;
}

export function PetsView({level, onChangeLevel, profile}: PetsViewProps) {
  const current = ALERT_LEVELS[level];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-600">
          Guia Pet Seguro · Atualiza conforme o farol
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Cuidados com cães e gatos
        </h2>
      </div>

      {/* Status atual + seletor rápido para consulta */}
      <section
        aria-label="Nível do alerta para orientações de pets"
        className="rounded-2xl border p-5"
        style={{
          borderColor: current.surfaceBorder,
          backgroundColor: current.surfaceBg,
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-base font-bold" style={{color: current.headingColor}}>
            Nível selecionado: {current.label}
          </p>
          <p className="text-sm text-slate-700">{current.petIntro}</p>
        </div>

        <div
          role="group"
          aria-label="Ver orientações para outro nível"
          className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {ALERT_ORDER.map((id) => {
            const item = ALERT_LEVELS[id];
            const isActive = id === level;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeLevel(id)}
                aria-pressed={isActive}
                className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition-colors ${
                  isActive
                    ? 'border-transparent'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: item.activeButtonBg,
                        color: item.activeButtonText,
                      }
                    : undefined
                }
              >
                <span
                  className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                  style={{
                    backgroundColor: isActive ? '#FFFFFF' : item.lampColor,
                  }}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Orientações separadas: Cães e Gatos */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch">
        <section
          aria-labelledby="guia-caes-heading"
          className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 id="guia-caes-heading" className="text-xl font-bold text-slate-900">
                Cães
              </h3>
              {profile.temCao && (
                <p className="mt-0.5 text-sm font-semibold text-[#0F3A6E]">
                  Você marcou que tem cão em casa
                </p>
              )}
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F3A6E]">
              <Dog className="h-7 w-7" aria-hidden="true" />
            </div>
          </div>

          <ul className="mt-5 space-y-4">
            {current.dogGuidance.map((tip, index) => (
              <li
                key={tip}
                className="flex items-start gap-3 text-base leading-relaxed text-slate-800"
              >
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold tabular-nums text-slate-800"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="guia-gatos-heading"
          className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 id="guia-gatos-heading" className="text-xl font-bold text-slate-900">
                Gatos
              </h3>
              {profile.temGato && (
                <p className="mt-0.5 text-sm font-semibold text-[#0F3A6E]">
                  Você marcou que tem gato em casa
                </p>
              )}
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F3A6E]">
              <Cat className="h-7 w-7" aria-hidden="true" />
            </div>
          </div>

          <ul className="mt-5 space-y-4">
            {current.catGuidance.map((tip, index) => (
              <li
                key={tip}
                className="flex items-start gap-3 text-base leading-relaxed text-slate-800"
              >
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold tabular-nums text-slate-800"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
