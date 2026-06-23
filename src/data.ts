/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CityData, ServiceOption, HelperOption, PackingOption } from './types';

export const CITIES: CityData[] = [
  { id: 'sbo', name: 'Santa Bárbara d\'Oeste', distanceFromBase: 0, estimatedTimeMin: 20 },
  { id: 'americana', name: 'Americana', distanceFromBase: 8, estimatedTimeMin: 25 },
  { id: 'nova_odessa', name: 'Nova Odessa', distanceFromBase: 12, estimatedTimeMin: 30 },
  { id: 'limeira', name: 'Limeira', distanceFromBase: 25, estimatedTimeMin: 40 },
  { id: 'sumare', name: 'Sumaré', distanceFromBase: 22, estimatedTimeMin: 35 },
  { id: 'hortolandia', name: 'Hortolândia', distanceFromBase: 28, estimatedTimeMin: 45 },
  { id: 'piracicaba', name: 'Piracicaba', distanceFromBase: 40, estimatedTimeMin: 50 },
  { id: 'campinas', name: 'Campinas', distanceFromBase: 45, estimatedTimeMin: 55 },
  { id: 'paulinia', name: 'Paulínia', distanceFromBase: 35, estimatedTimeMin: 45 },
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: 'carreto',
    title: 'Carretos e Pequenos Fretes',
    description: 'Ideal para transportar poucos itens, eletrodomésticos, móveis avulsos ou compras rápidas.',
    basePrice: 90,
    iconName: 'Truck',
    loadType: 'Utilitário / Caminhonete leve'
  },
  {
    id: 'mudanca_residencial',
    title: 'Mudança Residencial Completa',
    description: 'Serviço profissional de mudança de casas ou apartamentos, com acomodação minuciosa de móveis.',
    basePrice: 380,
    iconName: 'Home',
    loadType: 'Caminhão Baú Grande de Mudanças'
  },
  {
    id: 'mudanca_comercial',
    title: 'Mudança Comercial / Escritórios',
    description: 'Mais agilidade para transferir escritórios, comércios, arquivos e estoques corporativos com segurança.',
    basePrice: 550,
    iconName: 'Briefcase',
    loadType: 'Caminhão Baú Executivo'
  },
  {
    id: 'transporte_geral',
    title: 'Entregas, Coletas e Logística Corporativa (PJ)',
    description: 'Atendemos demandas de empresas para coletas e entregas urgentes de cargas em geral em todo o estado de São Paulo, com agilidade e total conformidade.',
    basePrice: 200,
    iconName: 'Box',
    loadType: 'Utilitários e Caminhões Baú'
  }
];

export const HELPER_OPTIONS: HelperOption[] = [
  {
    id: '0',
    label: 'Apenas Motorista',
    price: 0,
    description: 'Você ajuda no carregamento ou contrata seus próprios ajudantes.'
  },
  {
    id: '1',
    label: '1 Ajudante Extra',
    price: 120,
    description: 'Auxílio completo para carregar e descarregar móveis e caixas de tamanho médio.'
  },
  {
    id: '2',
    label: '2 Ajudantes Extras',
    price: 220,
    description: 'Ideal para pianos, sofás grandes, armários pesados ou escadas desafiadoras.'
  }
];

export const PACKING_OPTIONS: PackingOption[] = [
  {
    id: 'cliente',
    label: 'Embalagem por Conta do Cliente',
    price: 0,
    description: 'Nós transportamos; tudo já deve estar devidamente encaixotado e embalado por você.'
  },
  {
    id: 'basica',
    label: 'Proteção Básica Inclusa (Nossos Protetores)',
    price: 40,
    description: 'Acomodação no caminhão com mantas acolchoadas protetoras, cobertores e amarras de nylon.'
  },
  {
    id: 'completa',
    label: 'Proteção Completa Premium (Plástico Bolha + Caixas)',
    price: 150,
    description: 'Nossa equipe protege tudo com plástico bolha de alta gramatura, papelão ondulado e fitas adesivas.'
  }
];

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  date: string;
  service: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'José Carlos Albuquerque',
    city: 'Santa Bárbara d\'Oeste - Centro',
    rating: 5,
    text: 'Contratei a Lima para minha mudança do Jd. Europa para o Centro de SBO. Chegaram exatamente na hora marcada, pessoal super educado e cuidadoso com meus móveis, principalmente com a geladeira e espelhos. Recomendo muito!',
    date: 'há 1 semana',
    service: 'Mudança Residencial'
  },
  {
    id: 't2',
    name: 'Aline Schmidt Rocha',
    city: 'Americana - Vila Frezzarin',
    rating: 5,
    text: 'Melhor preço de carreto que encontrei na região de Santa Bárbara e Americana. Fizemos o frete de uma estante pesada e duas poltronas, o motorista foi extremamente prestativo ajudando a acomodar tudo na sala sem pressa.',
    date: 'há 2 semanas',
    service: 'Carretes e Pequenos Fretes'
  },
  {
    id: 't3',
    name: 'Marcos de Oliveira',
    city: 'Nova Odessa - Jardim Alvorada',
    rating: 5,
    text: 'Precisávamos mudar uma clínica odontológica inteira de SBO para Nova Odessa. O cuidado com os equipamentos odontológicos foi incrível. Tudo envolto em plástico bolha grosso. Processo limpo, rápido e nota 10.',
    date: 'há 1 mês',
    service: 'Mudança Comercial'
  }
];

export interface SeoArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  keywords: string[];
  content: string;
}

export const SEO_ARTICLES: SeoArticle[] = [
  {
    id: 'art1',
    title: 'Guia Completo de Mudanças em Santa Bárbara d\'Oeste e Americana: Como Economizar?',
    slug: 'guia-mudancas-santa-barbara-d-oeste-americana',
    excerpt: 'Planejar fretes e mudanças residenciais nas cidades de Santa Bárbara d\'Oeste (SBO) e Americana não precisa ser estressante. Saiba como escolher o melhor caminhão de transporte, embalar com proteção e pagar um preço justo.',
    keywords: [
      'mudanças em santa barbara d\'oeste',
      'mudanças em americana sp',
      'fretes santa barbara d\'oeste',
      'carretos sbo',
      'preço de carreto americana',
      'caminhao de mudanca santa barbara',
      'empresa de transportes sbo'
    ],
    content: `Se você está planejando mudar de casa ou escritório, com certeza está buscando as melhores opções de **mudanças em Santa Bárbara d'Oeste** e **mudanças em Americana**. Essa transferência exige organização estratégica para evitar dor de cabeça e taxas extras indesejadas.

### 1. Comece Descartando o que Não Usa
Antes de solicitar seu **carreto barato em sbo** ou o caminhão baú, faça uma limpa. Roupas, móveis antigos ou utensílios obsoletos aumentam o volume da carga. Menos coisas significam um transporte mais rápido e custos reduzidos!

### 2. Escolha o Tipo de Veículo Adequado
Muito se pergunta sobre a diferença entre **carreto** e **mudança completa**:
* **Carretos e Pequenos Fretes**: São indicados para cargas parciais ou eletrodomésticos avulsos, geralmente feitos com furgões ou caminhonetes utilitárias leves. Excelente opção econômica!
* **Mudança Residencial**: Ideal para transferir mobílias inteiras de casas ou apartamentos, usando caminhões baú amplos e equipados com mantas acolchoadas protetoras de fábrica para evitar riscos ou batidas.

### 3. A Importância da Proteção das Peças
Ao contratar um bom serviço de **fretes em Santa Bárbara d\'Oeste**, certifique-se de que a empresa utiliza proteções adequadas. Armários de MDF, tampos de vidro e TVs de LED exigem mantos grossos ou plástico bolha premium de alta gramatura para resistir às imperfeições do asfalto das rodovias (como a SP-304 e Rodovia dos Bandeirantes).

### 4. Mudanças para o Interior, Capital e Litoral Paulista
A Lima Transportes não se limita a carretos regionais. Nossa maior especialidade são as saídas de Santa Bárbara e Americana para **qualquer cidade de todo o estado de São Paulo**, incluindo a Grande SP e o **Litoral Paulista** (como Santos, Praia Grande, Guarujá, Caraguatatuba e São Sebastião). Oferecemos o melhor custo-benefício de transporte intermunicipal programado.`
  },
  {
    id: 'art2',
    title: 'Como Encontrar o Melhor Serviço de Carreto no Bairro Jardim Europa, Cidade Nova e Zona Leste de SBO',
    slug: 'carretos-jardim-europa-zona-leste-sbo',
    excerpt: 'Procurando carreto ou frete rápido nos maiores bairros de Santa Bárbara? Descubra como funciona o atendimento local de transporte de móveis na Zona Leste e Jardim Europa com preço acessível.',
    keywords: [
      'carretes jardim europa sbo',
      'frete zona leste santa barbara d\'oeste',
      'mudancas jd europa',
      'transporte de moveis sbo',
      'carreto barato nova odessa',
      'prestador de frete sbo'
    ],
    content: `Os bairros da Zona Leste de Santa Bárbara d'Oeste, como o movimentado **Jardim Europa**, **Cidade Nova**, **Jardim Esmeralda** e áreas fronteiriças com Americana, concentram uma grande demanda diária por **carretos e fretes rápidos**. 

### Velocidade de Atendimento na Zona Leste de Santa Bárbara
Por serem bairros residenciais populosos e com forte comércio ativo, a circulação de utilitários de frete é intensa. Optar por um prestador de serviço estruturado regionalmente — como a **Lima Transportes** — garante que seu frete seja realizado rapidamente, muitas vezes em **menos de 30 minutos** após a confirmação no WhatsApp!

### Dicas para Quem Mora em Apartamentos (Sem Elevador)
Se você mora em condomínios de Santa Bárbara d'Oeste (como os condomínios residenciais do Mollon ou São Francisco) que não possuem elevador, avise previamente:
1. **Andar do Imóvel**: Informe se o transporte envolverá escadas sinuosas.
2. **Ajudantes Extras**: Planeje contratar ao menos 2 ajudantes para aliviar o peso e garantir que as peças passem pelos lances de escada sem colidir contra o reboco das paredes.`
  },
  {
    id: 'art3',
    title: 'Fretes e Coletas Urgentes para Empresas em Americana e Santa Bárbara d\'Oeste com Destino a Todo o Estado de SP',
    slug: 'fretes-coletas-urgentes-empresas-sbo-americana-sp',
    excerpt: 'Sua empresa precisa de transportes rápidos, fretes urgentes ou coletas corporativas em Americana e Santa Bárbara d\'Oeste? Atendemos indústrias e comércios com coletas imediatas e distribuição em todo o estado de São Paulo.',
    keywords: [
      'fretes urgentes americana',
      'coletas urgentes santa barbara do oeste',
      'transportes rapidos sao paulo',
      'entregas corporativas sp',
      'coletas para empresas',
      'frete rápido americana',
      'coleta urgente sbo'
    ],
    content: `No dinâmico mercado industrial e comercial de **Americana** e **Santa Bárbara d'Oeste**, a agilidade na logística é um diferencial competitivo essencial. Seja para o envio urgente de matérias-primas, peças, malotes ou mercadorias prontas para distribuição, contar com um serviço confiável de **fretes urgentes** e **coletas urgentes** é o que mantém sua empresa rodando sem interrupções.

### Atendimento Especializado para Empresas (B2B)
A Lima Transportes é especialista em atender demandas corporativas sob medida. Realizamos **coletas e entregas rápidas** para indústrias têxteis, metalúrgicas, comércios varejistas e e-commerce de toda a região metropolitana. Nossa frota está de prontidão para coletas imediatas com destino a **qualquer cidade de todo o estado de São Paulo**, unindo rapidez, profissionalismo e emissão regular de Nota Fiscal eletrônica (NF-e).

### Fretes e Coletas Urgentes: Por que nos Escolher?
* **Pontualidade Absoluta**: Respeitamos janelas de carregamento e prazos críticos de recebimento de cargas industriais.
* **Saída Imediata**: Acionamento expresso de veículos adequados para entregas de cargas fracionadas ou dedicadas em tempo recorde.
* **Cobertura Estadual Integral**: Coletamos em Americana, SBO e cidades vizinhas com entrega direta em qualquer ponto do Estado de SP (incluindo capital, interior e litoral paulista).
* **Transportes Rápidos e Seguros**: Equipe treinada e preparada para o manuseio de caixas, paletes, insumos e equipamentos industriais pesados com total zelo.`
  }
];
