export const BUSINESS = {
  name: 'Boaventura 105',
  tagline: 'Terraplanagem, Represas, Materiais & Treinamento Prático',
  director: 'Vinicius Boaventura',
  city: 'Itaberaba',
  state: 'BA',
  region: 'Itaberaba e toda a região da Chapada Diamantina',
  whatsappPrimary: '5571987123298',
  whatsappDisplay: '(71) 98712-3298',
  phoneSecondary: '(75) 98712-5855',
  phoneSecondaryRaw: '5575987125855',
  email: 'boaventura.st@hotmail.com',
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappPrimary}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  accent: 'amber' | 'hydro';
  whatsappText: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'terraplanagem',
    tag: '01 / MOVIMENTAÇÃO DE SOLO',
    title: 'Terraplanagem de Precisão',
    subtitle: 'Corte, aterro, nivelamento e abertura de estradas',
    description:
      'Preparação completa de terrenos urbanos e rurais com Retroescavadeira CAT 416E e Caminhão Caçamba. Nivelamento técnico, limpeza de lotes, abertura de acessos e fundações.',
    highlights: [
      'Nivelamento e compactação de lotes e fazendas',
      'Abertura e manutenção de estradas vicinais',
      'Remoção de entulho e bota-fora com caçamba',
    ],
    image: './images/cat-earthwork.jpg',
    accent: 'amber',
    whatsappText: 'Olá Vinicius! Gostaria de um orçamento para serviço de Terraplanagem em Itaberaba/região.',
  },
  {
    id: 'lagos-represas',
    tag: '02 / ESCAVAÇÃO & LIMPEZA HÍDRICA',
    title: 'Lagos, Lagoas e Represas',
    subtitle: 'Abertura, ampliação e retirada de lama e barro',
    description:
      'Construção de açudes, tanques e represas do zero com taludes bem moldados, além de desassoreamento profundo: removemos lama, barro e sedimentos acumulados para devolver a capacidade máxima de água.',
    highlights: [
      'Escavação e modelagem de lagos e represas rurais',
      'Limpeza e retirada pesada de lama e barro',
      'Recuperação de açudes assoreados com maquinário próprio',
    ],
    image: './images/cat-dam-excavation.jpg',
    accent: 'hydro',
    whatsappText: 'Olá! Preciso de orçamento para escavação ou limpeza (retirada de lama/barro) de lago/represa.',
  },
  {
    id: 'locacao',
    tag: '03 / FROTA & LOCAÇÃO',
    title: 'Retroescavadeira & Caçamba',
    subtitle: 'Locação por hora, diária ou empreitada fechada',
    description:
      'Equipamentos revisados, operador altamente experiente e pontualidade na entrega. Atendemos obras civis, propriedades rurais, chácaras e demandas emergenciais em Itaberaba e região.',
    highlights: [
      'Retroescavadeira CAT 416E pronta para trabalho pesado',
      'Caminhão Caçamba para transporte e carga ágil',
      'Atendimento flexível: hora máquina ou pacote fechado',
    ],
    image: './images/cat-416e-profile.jpg',
    accent: 'amber',
    whatsappText: 'Olá! Quero consultar disponibilidade e valor de locação da Retroescavadeira CAT 416E e Caçamba.',
  },
];

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  granulometry: string;
  density: string;
  colorHex: string;
  secondaryHex: string;
  uses: string[];
  description: string;
}

export const MATERIALS: MaterialItem[] = [
  {
    id: 'areia',
    name: 'Areia Lavada',
    category: 'Agregado Fino',
    granulometry: '0,15 – 4,8 mm',
    density: '1,50 t/m³',
    colorHex: '#E6C280',
    secondaryHex: '#C29B57',
    uses: ['Concreto estrutural', 'Reboco e chapisco', 'Assentamento de blocos'],
    description: 'Areia selecionada, limpa e livre de impurezas orgânicas. Ideal para acabamento liso e concreto resistente.',
  },
  {
    id: 'brita',
    name: 'Brita (0 e 1)',
    category: 'Agregado Graúdo',
    granulometry: '4,8 – 19 mm',
    density: '1,45 t/m³',
    colorHex: '#8E95A2',
    secondaryHex: '#4B5260',
    uses: ['Lajes, vigas e pilares', 'Pisos industriais', 'Drenagem e base de estradas'],
    description: 'Pedra britada de alta resistência mecânica para concretos de alto desempenho e drenagem eficiente.',
  },
  {
    id: 'pedrisco',
    name: 'Pedrisco',
    category: 'Agregado Médio-Fino',
    granulometry: '4,8 – 9,5 mm',
    density: '1,48 t/m³',
    colorHex: '#A6ACB8',
    secondaryHex: '#676E7D',
    uses: ['Pré-moldados e blocos', 'Calçadas e pisos intertravados', 'Concreto de alta fluidez'],
    description: 'Granulometria uniforme para preenchimento perfeito em concreto fino, calçamentos e paisagismo.',
  },
  {
    id: 'arenoso',
    name: 'Arenoso & Gravilhão',
    category: 'Aterro & Base',
    granulometry: 'Variável / Compactável',
    density: '1,65 t/m³',
    colorHex: '#C87A3B',
    secondaryHex: '#8C4E20',
    uses: ['Aterro e nivelamento', 'Sub-base de estradas rurais', 'Cascalhamento de acessos'],
    description: 'Excelente poder de compactação para aterros firmes, pátios e recuperação de estradas em fazendas.',
  },
];

export const GALLERY_ITEMS = [
  {
    src: './images/cat-sunset.jpg',
    title: 'Braço Hidráulico CAT 416E',
    category: 'Força & Precisão',
    caption: 'Operação ao entardecer em Itaberaba — potência hidráulica para escavação pesada.',
  },
  {
    src: './images/cat-dam-excavation.jpg',
    title: 'Escavação de Represa Rural',
    category: 'Lagos & Represas',
    caption: 'Modelagem completa de bacia e taludes para captação e armazenamento de água.',
  },
  {
    src: './images/cat-416e-profile.jpg',
    title: 'Retroescavadeira CAT 416E',
    category: 'Frota Própria',
    caption: 'Equipamento revisado, disponível para obras, escavação e aulas práticas.',
  },
  {
    src: './images/cat-earthwork.jpg',
    title: 'Terraplanagem e Limpeza de Solo',
    category: 'Terraplanagem',
    caption: 'Movimentação de terra, remoção de barro e nivelamento em terreno irregular.',
  },
  {
    src: './images/cat-lake-basin.jpg',
    title: 'Ampliação de Açude e Tanque',
    category: 'Desassoreamento',
    caption: 'Aprofundamento e limpeza total de lama e sedimentos em lagoa rural.',
  },
];
