export type AlertLevel = 'normal' | 'atencao' | 'alerta' | 'inundacao';

export type TabId = 'painel' | 'abrigos' | 'pets' | 'cadastro';

export interface LocalProfile {
  bairro: string;
  temCao: boolean;
  temGato: boolean;
}

export interface AlertConfig {
  id: AlertLevel;
  label: string;
  shortLabel: string;
  statusLine: string;
  message: string;
  actionSummary: string;
  lampColor: string;
  surfaceBg: string;
  surfaceBorder: string;
  headingColor: string;
  activeButtonBg: string;
  activeButtonText: string;
  petIntro: string;
  dogGuidance: string[];
  catGuidance: string[];
}

export const ALERT_LEVELS: Record<AlertLevel, AlertConfig> = {
  normal: {
    id: 'normal',
    label: 'NORMAL',
    shortLabel: 'Normal',
    statusLine: 'Situação tranquila em Raposos',
    message:
      'Rio das Velhas dentro da normalidade. Monitoramento preventivo ativo em Raposos e nas cidades vizinhas mais altas (Rio Acima, Itabirito e Nova Lima).',
    actionSummary: 'Siga sua rotina com tranquilidade e mantenha o alerta por SMS ativo.',
    lampColor: '#15803D',
    surfaceBg: '#F0FDF4',
    surfaceBorder: '#86EFAC',
    headingColor: '#14532D',
    activeButtonBg: '#15803D',
    activeButtonText: '#FFFFFF',
    petIntro: 'Momento ideal para organizar tudo com calma caso venha chuva forte.',
    dogGuidance: [
      'Mantenha a coleira com identificação simples (telefone da família ou de um vizinho).',
      'Guarde a guia e a carteira de vacina em um lugar fácil de alcançar perto da porta.',
      'Combine com um vizinho de confiança ou parente em área alta caso precise sair rápido.',
    ],
    catGuidance: [
      'Deixe a caixa de transporte limpa, aberta e com um paninho conhecido para o gato se acostumar.',
      'Mantenha a carteirinha de vacina e um pouco de ração em embalagem bem fechada.',
      'Se possível, evite que o gato saia para a rua em dias de chuva forte ou trovoada.',
    ],
  },
  atencao: {
    id: 'atencao',
    label: 'ATENÇÃO',
    shortLabel: 'Atenção',
    statusLine: 'Volume do rio começou a subir',
    message:
      'Olá, vizinho(a). As chuvas nas cidades vizinhas mais altas elevaram o volume do rio. Ainda não há risco imediato, mas sempre acompanhe os boletins oficiais.',
    actionSummary: 'Fique atento às notícias e avise familiares que moram perto das margens.',
    lampColor: '#B45309',
    surfaceBg: '#FEFCE8',
    surfaceBorder: '#FCD34D',
    headingColor: '#713F12',
    activeButtonBg: '#B45309',
    activeButtonText: '#FFFFFF',
    petIntro: 'Hora de trazer os animais para perto e deixar o kit básico à mão.',
    dogGuidance: [
      'Evite deixar o cão solto no quintal perto do rio ou em áreas mais baixas.',
      'Separe ração para 2 dias, potinho de água, guia firme e remédios de uso contínuo.',
      'Redobre o cuidado com cães idosos ou medrosos durante chuvas fortes.',
    ],
    catGuidance: [
      'Recolha seu gato para dentro de casa e feche rotas de fuga para a rua ou telhado.',
      'Deixe a caixa de transporte montada em um cômodo calmo e de fácil acesso.',
      'Separe ração, sachê e um pouco de areia higiênica em saco plástico resistente.',
    ],
  },
  alerta: {
    id: 'alerta',
    label: 'ALERTA',
    shortLabel: 'Alerta',
    statusLine: 'Nível do rio segue subindo',
    message:
      'O nível do rio segue subindo. Acompanhe as atualizações da Defesa Civil. Se mora próximo às margens ou gargalos, deixe sua mala essencial perto da porta.',
    actionSummary: 'Prepare documentos, remédios, lanterna e a saída dos seus animais.',
    lampColor: '#C2410C',
    surfaceBg: '#FFF7ED',
    surfaceBorder: '#FDBA74',
    headingColor: '#7C2D12',
    activeButtonBg: '#C2410C',
    activeButtonText: '#FFFFFF',
    petIntro: 'Não espere a água chegar: deixe tudo pronto para sair junto com seus pets.',
    dogGuidance: [
      'Mantenha o cão dentro de casa ou em área alta e segura, sempre longe de correntes curtas.',
      'Coloque a coleira de identificação e deixe a guia pendurada ao lado da mala essencial.',
      'Leve água potável, ração, toalha e os remédios junto com os seus documentos.',
    ],
    catGuidance: [
      'Mantenha o gato dentro de um único cômodo seguro para não precisar procurá-lo na hora de sair.',
      'Deixe a caixa de transporte fechada após colocar o gato, se a água já estiver perto da rua.',
      'Forre a caixa com jornal ou pano e cubra parte dela com uma toalha para reduzir o susto.',
    ],
  },
  inundacao: {
    id: 'inundacao',
    label: 'INUNDAÇÃO',
    shortLabel: 'Inundação',
    statusLine: 'Risco crítico de cheia',
    message:
      'Risco crítico de cheia. Mantenha a calma, desligue energia e gás e busque abrigos oficiais ou casas de parentes no alto.',
    actionSummary: 'Priorize sua vida e saia com segurança para lugares altos.',
    lampColor: '#B91C1C',
    surfaceBg: '#FEF2F2',
    surfaceBorder: '#FCA5A5',
    headingColor: '#7F1D1D',
    activeButtonBg: '#B91C1C',
    activeButtonText: '#FFFFFF',
    petIntro: 'Saia com segurança. Seus animais contam com você para chegar ao lugar alto.',
    dogGuidance: [
      'NUNCA deixe cães presos no quintal, em canil fechado ou amarrados na corrente.',
      'Se precisar sair de casa imediatamente, conduza o cão sempre na guia curta e firme.',
      'Evite passar por água funda ou correnteza. Peça ajuda à Defesa Civil (199) ou Bombeiros (193).',
    ],
    catGuidance: [
      'Leve gatos APENAS na caixa de transporte fechada e bem travada (ou em mochila segura própria para pets).',
      'Nunca tente atravessar a rua segurando o gato no colo sem proteção — o susto faz ele fugir.',
      'Mantenha a caixa coberta com pano leve para acalmar o animal até chegar ao abrigo ou casa no alto.',
    ],
  },
};

export const ALERT_ORDER: AlertLevel[] = ['normal', 'atencao', 'alerta', 'inundacao'];

export interface ShelterItem {
  id: string;
  name: string;
  network: 'Escola Municipal' | 'Escola Estadual';
  note: string;
}

export const OFFICIAL_SHELTERS: ShelterItem[] = [
  {
    id: 'mun-1',
    name: 'Abrigo Oficial 1 — Escola Municipal',
    network: 'Escola Municipal',
    note: 'Aguardando confirmação de endereço pela Defesa Civil',
  },
  {
    id: 'mun-2',
    name: 'Abrigo Oficial 2 — Escola Municipal',
    network: 'Escola Municipal',
    note: 'Aguardando confirmação de endereço pela Defesa Civil',
  },
  {
    id: 'mun-3',
    name: 'Abrigo Oficial 3 — Escola Municipal',
    network: 'Escola Municipal',
    note: 'Aguardando confirmação de endereço pela Defesa Civil',
  },
  {
    id: 'est-1',
    name: 'Abrigo Oficial 4 — Escola Estadual',
    network: 'Escola Estadual',
    note: 'Aguardando confirmação de endereço pela Defesa Civil',
  },
  {
    id: 'est-2',
    name: 'Abrigo Oficial 5 — Escola Estadual',
    network: 'Escola Estadual',
    note: 'Aguardando confirmação de endereço pela Defesa Civil',
  },
];

export const FLOOD_AREAS: string[] = [
  'Ponte de Ferro',
  'Vila Bela',
  'Matadouro',
  'Parte do Centro',
];

export const BOTTLENECK_POINTS: string[] = [
  'Várzea do Sítio',
  'Entrada do Bairro São Judas Tadeu',
  'Morro das Bicas / 3 pontes',
];

export const NEIGHBORHOOD_OPTIONS: string[] = [
  'Ponte de Ferro (Área de cheia)',
  'Vila Bela (Área de cheia)',
  'Matadouro (Área de cheia)',
  'Parte do Centro (Área de cheia)',
  'Várzea do Sítio (Ponto de gargalo)',
  'Entrada do Bairro São Judas Tadeu (Ponto de gargalo)',
  'Morro das Bicas / 3 pontes (Ponto de gargalo)',
  'Área alta / fora da margem do rio',
  'Outro bairro de Raposos',
];

export function buildWhatsAppMessage(level: AlertLevel, bairro?: string): string {
  const info = ALERT_LEVELS[level];
  const localLine = bairro ? `Meu bairro salvo: ${bairro}.\n` : '';
  return [
    `Alerta Rio das Velhas – Raposos/MG`,
    `Nível atual: ${info.label}`,
    '',
    info.message,
    '',
    localLine.trim(),
    `Emergência: Defesa Civil 199 | Bombeiros 193`,
    `Alerta gratuito por SMS: envie seu CEP para 40199.`,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}
