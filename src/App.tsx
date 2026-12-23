import {Building2, ClipboardList, Home, PawPrint} from 'lucide-react';
import {useEffect} from 'react';
import {AbrigosView} from './components/AbrigosView';
import {CadastroView} from './components/CadastroView';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PainelView} from './components/PainelView';
import {PetsView} from './components/PetsView';
import type {AlertLevel, LocalProfile, TabId} from './data/alerts';
import {useLocalStorage} from './hooks/useLocalStorage';

const DEFAULT_PROFILE: LocalProfile = {
  bairro: '',
  temCao: false,
  temGato: false,
};

const NAV_ITEMS: {id: TabId; label: string; icon: typeof Home}[] = [
  {id: 'painel', label: 'Painel', icon: Home},
  {id: 'abrigos', label: 'Abrigos', icon: Building2},
  {id: 'pets', label: 'Pets', icon: PawPrint},
  {id: 'cadastro', label: 'Cadastro', icon: ClipboardList},
];

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage<TabId>('arv_tab', 'painel');
  const [alertLevel, setAlertLevel] = useLocalStorage<AlertLevel>('arv_level', 'normal');
  const [seniorFont, setSeniorFont] = useLocalStorage<boolean>('arv_senior_font', false);
  const [profile, setProfile] = useLocalStorage<LocalProfile>('arv_profile', DEFAULT_PROFILE);

  useEffect(() => {
    const root = document.documentElement;
    if (seniorFont) {
      root.classList.add('senior-font');
    } else {
      root.classList.remove('senior-font');
    }
  }, [seniorFont]);

  const handleTabChange = (nextTab: TabId) => {
    setActiveTab(nextTab);
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  return (
    <div className="min-h-dvh bg-[#F4F6F8] text-slate-900">
      {/* Barra superior fixa e leve */}
      <header className="pt-safe fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[56px] max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <h1 className="truncate whitespace-nowrap text-[18px] font-bold tracking-tight text-[#0F3A6E]">
            Alerta Rio das Velhas
          </h1>

          <button
            type="button"
            onClick={() => setSeniorFont((prev) => !prev)}
            aria-pressed={seniorFont}
            aria-label={
              seniorFont
                ? 'Desativar letras maiores (Modo Idoso)'
                : 'Aumentar tamanho de todas as letras em 28% (Modo Idoso)'
            }
            className={`inline-flex h-[44px] min-w-[54px] shrink-0 items-center justify-center rounded-xl border px-3 text-[16px] font-bold transition-colors whitespace-nowrap ${
              seniorFont
                ? 'border-[#0F3A6E] bg-[#0F3A6E] text-white hover:bg-[#0B2D56]'
                : 'border-slate-300 bg-slate-50 text-[#0F3A6E] hover:bg-slate-100'
            }`}
          >
            A+
          </button>
        </div>
        <OfflineIndicator />
      </header>

      {/* Conteúdo principal com espaçamento seguro para barras fixas */}
      <main className="mx-auto max-w-5xl px-4 pb-[96px] pt-[76px] sm:px-6 sm:pb-[104px] sm:pt-[84px]">
        {activeTab === 'painel' && (
          <PainelView
            level={alertLevel}
            onChangeLevel={setAlertLevel}
            profile={profile}
            onNavigateCadastro={() => handleTabChange('cadastro')}
          />
        )}

        {activeTab === 'abrigos' && <AbrigosView profile={profile} />}

        {activeTab === 'pets' && (
          <PetsView
            level={alertLevel}
            onChangeLevel={setAlertLevel}
            profile={profile}
          />
        )}

        {activeTab === 'cadastro' && (
          <CadastroView
            profile={profile}
            onSaveProfile={setProfile}
            onClearProfile={() => setProfile(DEFAULT_PROFILE)}
          />
        )}
      </main>

      {/* Navegação inferior fixa com 4 separadores */}
      <nav
        aria-label="Navegação principal"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-sm"
      >
        <div className="mx-auto grid h-[64px] max-w-5xl grid-cols-4">
          {NAV_ITEMS.map(({id, label, icon: Icon}) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleTabChange(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 px-1 transition-colors ${
                  isActive
                    ? 'text-[#0F3A6E]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon
                  className="h-[22px] w-[22px] shrink-0"
                  strokeWidth={isActive ? 2.5 : 2}
                  aria-hidden="true"
                />
                <span
                  className={`whitespace-nowrap text-[12px] leading-none ${
                    isActive ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
