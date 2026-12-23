import {Check, MessageSquareText, ShieldCheck, Trash2} from 'lucide-react';
import {useState} from 'react';
import {NEIGHBORHOOD_OPTIONS, type LocalProfile} from '../data/alerts';
import {PWAInstallButton} from './PWAInstallButton';

interface CadastroViewProps {
  profile: LocalProfile;
  onSaveProfile: (next: LocalProfile) => void;
  onClearProfile: () => void;
}

export function CadastroView({
  profile,
  onSaveProfile,
  onClearProfile,
}: CadastroViewProps) {
  const [bairro, setBairro] = useState(profile.bairro);
  const [temCao, setTemCao] = useState(profile.temCao);
  const [temGato, setTemGato] = useState(profile.temGato);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSaveProfile({bairro, temCao, temGato});
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 3000);
  };

  const handleClear = () => {
    setBairro('');
    setTemCao(false);
    setTemGato(false);
    setSavedFeedback(false);
    onClearProfile();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-600">
          Privacidade e alerta oficial por SMS
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Cadastro local e LGPD
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Formulário salvo somente no celular */}
        <section
          aria-labelledby="cadastro-local-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3
                id="cadastro-local-heading"
                className="text-xl font-bold text-slate-900"
              >
                Suas preferências neste celular
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Tudo fica salvo apenas neste aparelho. Não pedimos CPF, nome nem localização por GPS.
              </p>
            </div>
            <ShieldCheck
              className="h-6 w-6 shrink-0 text-[#15803D]"
              aria-hidden="true"
            />
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="bairro-select"
                className="block text-base font-bold text-slate-900"
              >
                Seu bairro ou área de risco
              </label>
              <select
                id="bairro-select"
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
                className="mt-2 min-h-[52px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-[#0F3A6E] focus:outline-none"
              >
                <option value="">Escolha seu bairro</option>
                {NEIGHBORHOOD_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="space-y-3">
              <legend className="text-base font-bold text-slate-900">
                Você tem animais em casa?
              </legend>

              <label className="flex min-h-[56px] cursor-pointer items-center gap-3.5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={temCao}
                  onChange={(e) => setTemCao(e.target.checked)}
                  className="h-6 w-6 rounded border-slate-400 text-[#0F3A6E] accent-[#0F3A6E]"
                />
                <span className="text-base font-semibold text-slate-900">
                  Tenho cão
                </span>
              </label>

              <label className="flex min-h-[56px] cursor-pointer items-center gap-3.5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={temGato}
                  onChange={(e) => setTemGato(e.target.checked)}
                  className="h-6 w-6 rounded border-slate-400 text-[#0F3A6E] accent-[#0F3A6E]"
                />
                <span className="text-base font-semibold text-slate-900">
                  Tenho gato
                </span>
              </label>
            </fieldset>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F3A6E] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#0B2D56] active:scale-[0.99]"
              >
                {savedFeedback ? (
                  <>
                    <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Salvo neste aparelho</span>
                  </>
                ) : (
                  <span>Salvar preferências</span>
                )}
              </button>

              {(profile.bairro || profile.temCao || profile.temGato) && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Apagar dados</span>
                </button>
              )}
            </div>
          </form>

          <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600">
            <strong>Compromisso LGPD:</strong> nenhum dado digitado aqui é enviado pela internet. As escolhas ficam guardadas apenas na memória do seu navegador (localStorage) para facilitar seu uso diário.
          </p>
        </section>

        {/* Coluna lateral: SMS 40199 + Instalar PWA */}
        <div className="space-y-6 lg:col-span-5">
          <section
            aria-labelledby="sms-heading"
            className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 id="sms-heading" className="text-xl font-bold text-slate-900">
                Alerta oficial gratuito por SMS
              </h3>
              <MessageSquareText
                className="h-6 w-6 shrink-0 text-[#0F3A6E]"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 text-base leading-relaxed text-slate-800">
              Para receber alertas da Defesa Civil mesmo sem internet, envie um SMS com o número do seu <strong>CEP</strong> (somente números) para{' '}
              <strong className="tabular-nums text-[#0F3A6E]">40199</strong>.
            </p>
            <p className="mt-2 text-sm text-slate-700">
              O serviço é gratuito e funciona em qualquer celular simples.
            </p>

            <a
              href="sms:40199"
              className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F3A6E] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#0B2D56] active:scale-[0.99]"
            >
              <MessageSquareText className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Abrir SMS para 40199</span>
            </a>
          </section>

          <section
            aria-labelledby="instalar-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <h3 id="instalar-heading" className="text-lg font-bold text-slate-900">
              Usar com pouca internet
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Adicione este aplicativo à tela inicial do celular para abrir mais rápido e consultar abrigos e guia de pets mesmo offline.
            </p>
            <div className="mt-4">
              <PWAInstallButton />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
