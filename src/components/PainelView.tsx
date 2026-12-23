import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Phone,
  Share2,
  ShieldAlert,
} from 'lucide-react';
import {useState} from 'react';
import {
  ALERT_LEVELS,
  ALERT_ORDER,
  buildWhatsAppMessage,
  type AlertLevel,
  type LocalProfile,
} from '../data/alerts';

interface PainelViewProps {
  level: AlertLevel;
  onChangeLevel: (next: AlertLevel) => void;
  profile: LocalProfile;
  onNavigateCadastro: () => void;
}

function LevelIcon({level, className}: {level: AlertLevel; className?: string}) {
  switch (level) {
    case 'normal':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'atencao':
      return <Info className={className} aria-hidden="true" />;
    case 'alerta':
      return <AlertTriangle className={className} aria-hidden="true" />;
    case 'inundacao':
      return <ShieldAlert className={className} aria-hidden="true" />;
  }
}

export function PainelView({
  level,
  onChangeLevel,
  profile,
  onNavigateCadastro,
}: PainelViewProps) {
  const [copied, setCopied] = useState(false);
  const current = ALERT_LEVELS[level];
  const shareText = buildWhatsAppMessage(level, profile.bairro || undefined);
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-600">
          Raposos/MG · Monitoramento comunitário
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Painel do Rio das Velhas
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Coluna principal: Farol de Risco e Mensagem */}
        <section
          aria-labelledby="farol-heading"
          className="rounded-2xl border bg-white p-5 sm:p-6 lg:col-span-7"
          style={{
            borderColor: current.surfaceBorder,
            backgroundColor: current.surfaceBg,
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white"
                style={{backgroundColor: current.lampColor}}
              >
                <LevelIcon level={level} className="h-8 w-8" />
              </div>
              <div>
                <p
                  className="text-xs font-semibold tracking-wide"
                  style={{color: current.headingColor}}
                >
                  Nível atual do farol
                </p>
                <h3
                  id="farol-heading"
                  className="text-2xl font-bold leading-tight sm:text-3xl"
                  style={{color: current.headingColor}}
                >
                  {current.label}
                </h3>
              </div>
            </div>
          </div>

          {/* Semáforo interativo de 4 estados (teste) */}
          <div className="mt-5">
            <p className="mb-2.5 text-sm font-medium text-slate-700">
              Toque em uma cor abaixo para testar as orientações:
            </p>
            <div
              role="group"
              aria-label="Selecionar nível de risco para teste"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {ALERT_ORDER.map((id) => {
                const item = ALERT_LEVELS[id];
                const isActive = level === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeLevel(id)}
                    aria-pressed={isActive}
                    className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors ${
                      isActive
                        ? 'border-transparent shadow-sm'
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
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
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
          </div>

          {/* Mensagem humanizada */}
          <div className="mt-6 rounded-xl border border-black/10 bg-white p-5">
            <p className="text-lg font-semibold leading-relaxed text-slate-900 sm:text-xl">
              {current.message}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {current.actionSummary}
            </p>
          </div>
        </section>

        {/* Coluna lateral / abaixo no mobile: Emergência 199/193 e WhatsApp */}
        <div className="space-y-5 lg:col-span-5">
          <section
            aria-labelledby="emergencia-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <h3 id="emergencia-heading" className="text-lg font-bold text-slate-900">
              Telefones de emergência
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Toque para ligar direto pelo celular. Ligação gratuita.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <a
                href="tel:199"
                className="flex min-h-[72px] items-center justify-between gap-4 rounded-xl bg-[#0F3A6E] px-5 py-3.5 text-white transition-colors hover:bg-[#0B2D56] active:scale-[0.99]"
              >
                <div className="flex items-center gap-3.5">
                  <Phone className="h-7 w-7 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-base font-bold leading-tight">Defesa Civil</div>
                    <div className="text-sm text-blue-100">Ajuda e alerta de cheia</div>
                  </div>
                </div>
                <span className="text-3xl font-bold tabular-nums tracking-tight">199</span>
              </a>

              <a
                href="tel:193"
                className="flex min-h-[72px] items-center justify-between gap-4 rounded-xl bg-[#B91C1C] px-5 py-3.5 text-white transition-colors hover:bg-[#991B1B] active:scale-[0.99]"
              >
                <div className="flex items-center gap-3.5">
                  <Phone className="h-7 w-7 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-base font-bold leading-tight">Bombeiros</div>
                    <div className="text-sm text-red-100">Resgate imediato</div>
                  </div>
                </div>
                <span className="text-3xl font-bold tabular-nums tracking-tight">193</span>
              </a>
            </div>
          </section>

          <section
            aria-labelledby="partilhar-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <h3 id="partilhar-heading" className="text-lg font-bold text-slate-900">
              Avisar vizinhos e família
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Envia um resumo curto em texto simples para gastar pouca internet.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#15803D] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#166534] active:scale-[0.99]"
              >
                <Share2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Partilhar alerta no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-green-700" aria-hidden="true" />
                    <span className="text-green-800">Mensagem copiada!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar texto do alerta</span>
                  </>
                )}
              </button>
            </div>
          </section>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            {profile.bairro ? (
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-600">Seu bairro salvo</p>
                  <p className="mt-0.5 text-base font-bold text-slate-900">
                    {profile.bairro}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onNavigateCadastro}
                  className="min-h-[44px] shrink-0 rounded-lg px-3 text-sm font-semibold text-[#0F3A6E] underline underline-offset-4 hover:bg-slate-100"
                >
                  Alterar
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-700">
                  Quer salvar seu bairro e se tem pet neste celular?
                </p>
                <button
                  type="button"
                  onClick={onNavigateCadastro}
                  className="min-h-[44px] shrink-0 rounded-lg px-3 text-sm font-semibold text-[#0F3A6E] underline underline-offset-4 hover:bg-slate-100"
                >
                  Ir ao Cadastro
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
