// Conteúdo de APRESENTAÇÃO: marcas, cases, números e depoimentos são fictícios.
// Troque por material real (e autorizado) antes de divulgar o site.

export interface CaseStudy {
  slug: string;
  client: string;
  campaign: string;
  category: string;
  summary: string;
  challenge: string;
  idea: string;
  solution: string;
  results: { value: string; label: string }[];
  alt: { cover: string; piece1: string; piece2: string };
}

export const CASES: CaseStudy[] = [
  {
    slug: 'torra-alta',
    client: 'Torra Alta',
    campaign: 'Acorda, cidade',
    category: 'Campanha de marca',
    summary: 'Uma torrefação de bairro virou o despertador oficial da cidade.',
    challenge: 'O café era ótimo, mas a marca era só mais uma na prateleira e pouca gente passava na loja de manhã.',
    idea: 'Falar com quem acorda cedo antes do primeiro gole: nos pontos de ônibus, no caminho e no celular.',
    solution: 'Mídia externa, embalagem nova e conteúdo publicado às seis da manhã.',
    results: [
      { value: '+38%', label: 'de vendas na loja em 3 meses' },
      { value: '2,1 mi', label: 'de pessoas alcançadas' },
      { value: '+12 mil', label: 'novos seguidores' },
    ],
    alt: {
      cover: 'Nascer do sol sobre a cidade, com o título Acorda, cidade e um copo de café fumegante da Torra Alta',
      piece1: 'Outdoor iluminado num muro de tijolos ao anoitecer, com Acorda, cidade e o copo da Torra Alta',
      piece2: 'Pacote de café em grãos e copo da Torra Alta sobre mesa de madeira, com Acorda, cidade em fundo laranja',
    },
  },
  {
    slug: 'ferrum',
    client: 'Ferrum Club',
    campaign: 'Desculpa não levanta peso',
    category: 'Branding e social',
    summary: 'Uma academia parou de vender aparelho e passou a vender atitude.',
    challenge: 'Competir com redes grandes sem entrar na guerra de preço.',
    idea: 'Assumir um tom direto, que provoca a desculpa de cada um e convida a começar hoje.',
    solution: 'Nova identidade, peças de rua e uma série de vídeos curtos com alunos.',
    results: [
      { value: '+420', label: 'matrículas no lançamento' },
      { value: '3,4x', label: 'mais contatos pelo Instagram' },
      { value: '91%', label: 'de renovação no trimestre' },
    ],
    alt: {
      cover: 'Desculpa não levanta peso, em branco e verde-limão sobre concreto escuro, ao lado de uma anilha de 25 kg',
      piece1: 'Abrigo de ônibus à noite com o cartaz aceso da campanha e uma barra com anilhas',
      piece2: 'Camiseta preta num cabide com a frase da campanha e etiqueta Drop 01, sobre fundo verde-limão',
    },
  },
  {
    slug: 'verdejo',
    client: 'Verdejo',
    campaign: 'Da terra pro prato',
    category: 'Identidade visual',
    summary: 'Um mercado de orgânicos ganhou uma cara tão fresca quanto a sua banca.',
    challenge: 'A loja parecia cara e distante, mesmo comprando direto de produtores da região.',
    idea: 'Mostrar o caminho curto entre o produtor e a mesa, com nome e rosto de quem planta.',
    solution: 'Logo, embalagens, sinalização e campanha de inauguração.',
    results: [
      { value: '+27%', label: 'no valor médio da compra' },
      { value: '64', label: 'produtores apresentados' },
      { value: '4,9', label: 'de nota média dos clientes' },
    ],
    alt: {
      cover: 'Da terra pro prato em fundo verde, cercado por ilustrações de legumes e frutas',
      piece1: 'Três lambe-lambes num muro (Colhido hoje cedo, Da terra pro prato, Cenoura com terra é elogio) e um caixote de legumes',
      piece2: 'Celular com a publicação Cesta da semana, 8 itens por R$ 59, entre legumes ilustrados',
    },
  },
  {
    slug: 'nuvia',
    client: 'Nuvia',
    campaign: 'Trava é coisa do passado',
    category: 'Marketing digital',
    summary: 'Um provedor regional trocou o "megas por real" por uma promessa que todo mundo entende.',
    challenge: 'Ofertas iguais em todo lugar e custo de aquisição subindo.',
    idea: 'Transformar a tela travada, que todo mundo odeia, no inimigo da campanha.',
    solution: 'Mídia paga segmentada por bairro, páginas de conversão e peças de rua.',
    results: [
      { value: '-34%', label: 'no custo por contrato' },
      { value: '+1.900', label: 'assinaturas em 6 meses' },
      { value: '5,2%', label: 'de conversão nas páginas' },
    ],
    alt: {
      cover: 'Trava é coisa do passado, com efeito de falha, rastros de luz e um velocímetro marcando 600 mega',
      piece1: 'Outdoor no alto de um prédio, numa cidade à noite, com o título da campanha e o velocímetro',
      piece2: 'Celular com publicação comparando uma videochamada travada (Antes) com uma imagem nítida (Com Nuvia)',
    },
  },
  {
    slug: 'brasa-osso',
    client: 'Brasa & Osso',
    campaign: 'Fome de verdade',
    category: 'Lançamento',
    summary: 'Uma hamburgueria abriu as portas já com fila.',
    challenge: 'Estrear em uma rua cheia de opções, sem ninguém conhecer a casa.',
    idea: 'Mostrar fogo, carne e mordida de perto, sem enfeite.',
    solution: 'Nome, identidade, contagem regressiva nas redes e noite de estreia.',
    results: [
      { value: '600', label: 'pessoas na noite de estreia' },
      { value: '+8 mil', label: 'seguidores antes de abrir' },
      { value: '3', label: 'semanas com reserva esgotada' },
    ],
    alt: {
      cover: 'Hambúrguer duplo ilustrado sobre chamas, com Fome de verdade e a oferta Smash duplo por R$ 32',
      piece1: 'Caixa de hambúrguer, copo com canudo e batata frita da Brasa e Osso sobre papel estampado',
      piece2: 'Quadro Terça do dobro, 2 smash por R$ 49, em parede de azulejo preto sob um neon escrito Aberto',
    },
  },
];

export const SERVICES = [
  {
    title: 'Marca e estratégia',
    text: 'Diagnóstico, posicionamento e identidade para a sua marca ser reconhecida de longe.',
    items: ['Consultoria', 'Posicionamento', 'Identidade visual', 'Manual de marca'],
  },
  {
    title: 'Campanha e criação',
    text: 'Conceito e peças que param o dedo e ficam na cabeça, do outdoor ao feed.',
    items: ['Campanhas', 'Design criativo', 'Mídia externa', 'Impressos'],
  },
  {
    title: 'Digital e social',
    text: 'Conteúdo e mídia paga com meta clara: gerar contato e venda, e medir o que funcionou.',
    items: ['Social media', 'Tráfego pago', 'Conteúdo', 'Relatórios'],
  },
  {
    title: 'Vídeo e motion',
    text: 'Filmes, reels e animações que contam a história da marca em poucos segundos.',
    items: ['Institucional', 'Reels', 'Motion', 'Fotografia'],
  },
];

export const REELS = [
  { slug: 'torra-alta', title: 'Torra Alta: Acorda, cidade', description: 'Sem áudio. O sol nasce sobre a cidade, entram as palavras Acorda, cidade, surge um copo de café e o convite: Peça até 22h, chega no café.' },
  { slug: 'ferrum', title: 'Ferrum Club: Desculpa não levanta peso', description: 'Sem áudio. Três desculpas são riscadas (Tô sem tempo, Tá chovendo, Segunda eu começo), surge Desculpa não levanta peso e a oferta: 1ª semana grátis.' },
  { slug: 'brasa-osso', title: 'Brasa & Osso: Fome de verdade', description: 'Sem áudio. A palavra Fome se repete, um hambúrguer é montado sobre chamas com Fome de verdade e fecha com Smash duplo R$ 32 e Peça agora.' },
];

export const CLIENTS = [
  { slug: 'torra-alta', name: 'Torra Alta' },
  { slug: 'ferrum', name: 'Ferrum Club' },
  { slug: 'verdejo', name: 'Verdejo' },
  { slug: 'nuvia', name: 'Nuvia' },
  { slug: 'brasa-osso', name: 'Brasa & Osso' },
  { slug: 'lumo', name: 'Lumo Ótica' },
];

export const STATS = [
  { value: '150+', label: 'projetos entregues' },
  { value: '80+', label: 'clientes atendidos' },
  { value: '5', label: 'anos de estrada' },
  { value: '98%', label: 'de satisfação' },
];

export const TESTIMONIALS = [
  {
    quote: 'A gente parou de explicar o que vendia. As pessoas passaram a chegar sabendo.',
    name: 'Marina Duarte',
    role: 'Sócia, Torra Alta',
  },
  {
    quote: 'Eles disseram o que a gente não tinha coragem de dizer. Funcionou no primeiro mês.',
    name: 'Rafael Nogueira',
    role: 'Diretor, Ferrum Club',
  },
  {
    quote: 'Relatório que dá para entender e campanha que dá para defender para a diretoria.',
    name: 'Camila Prado',
    role: 'Gerente de marketing, Nuvia',
  },
];
