export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  images?: string[]; // Galeria adicional de imagens
  badge?: string;
  description: string;
  featured?: boolean;
  soldOut?: boolean;
  audio?: string; // URL de um áudio curto do produto ("Ouça antes de comprar")
  videos?: string[]; // links do YouTube (som/review), na ordem de exibição
  updatedAt?: string; // última alteração (sitemap e feed do Google)
  details?: ProductDetails; // abas da página (baterias): opcional
  sortOrder?: number; // ordem manual na loja (1 = primeiro); sem valor = ordem automática, depois dos fixados
}

/**
 * Conteúdo estruturado da página do produto, mostrado em abas (como nas páginas
 * da Pearl). Cada parte é opcional: só aparece a aba que tiver conteúdo.
 */
export interface ProductDetails {
  features?: { title: string; text: string }[];          // Características
  specs?: { label: string; value: string }[];            // Ficha técnica
  configs?: { code: string; pieces: string[]; image?: string; note?: string }[]; // Configurações (kits)
  addons?: { title: string; items: { size: string; code: string }[]; note?: string; image?: string }[]; // Tambores avulsos
  finishes?: { code?: string; name: string; image?: string }[]; // Acabamentos
  palette?: string;      // imagem com a paleta de cores
  finishesNote?: string; // ex.: "também em acabamentos custom"
}

export function hasDetails(d?: ProductDetails | null): d is ProductDetails {
  return !!d && Object.values(d).some(v => (Array.isArray(v) ? v.length > 0 : !!v));
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Istanbul Agop Traditional Clap Stack Set (11"/13"/15") CSFX',
    category: 'pratos',
    brand: 'istanbul',
    price: 2999.00,
    oldPrice: 3499.00,
    image: '',
    badge: 'Effect',
    description: 'O Istanbul Agop Traditional Clap Stack Set é uma coleção indispensável para bateristas que buscam um som autêntico e versátil. Disponível em três tamanhos — 11", 13" e 15" — este conjunto é ideal para diversos estilos musicais, desde o jazz sutil até o rock enérgico. Com design clássico e acabamento de alta qualidade, oferece um som vibrante, cheio de nuances e caráter. A construção artesanal e as técnicas de martelagem especializadas proporcionam uma resposta rápida e um ataque explosivo.',
    featured: true
  },
  {
    id: 2,
    name: 'Prato Istanbul Agop Xist Dry Dark Brilliant Crash 19"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2099.00,
    oldPrice: 2499.00,
    image: '',
    badge: 'Novo',
    description: 'As linhas "Dry Dark" possuem características sonoras mais particulares, inclinação para ritmos mais modernos, como Worship, Drum N\' Bass e estilos que envolvem misturas com elementos eletrônicos. O Prato Istanbul Agop Xist Dry Dark Brilliant Crash 19" possui timbre grave, dark e trash, mas com um ataque brilhante e preciso. Prato com espessura fina, que ao atacado possui decay curto, mas cortante. Pelo seu martelamento profundo, pode ser até usado como ride quando tocado mais leve. É um dos queridinhos da marca. Cada prato é feito à mão, garantindo durabilidade e sonoridade exclusiva.',
    featured: true
  },
  {
    id: 3,
    name: 'Prato Istanbul Agop "Joey Waronker" Signature Ride 24"',
    category: 'pratos',
    brand: 'istanbul',
    price: 5499.00,
    oldPrice: 6299.00,
    image: '',
    badge: 'Signature',
    description: 'O Prato Istanbul Agop "Joey Waronker" Signature Ride 24" é projetado para bateristas que buscam um som distintivo e poderoso. Com design elegante e acabamento impecável, oferece um som rico e profundo, perfeito para diversos estilos musicais, desde o jazz sofisticado até o rock enérgico. Sua construção artesanal e técnicas de martelagem especializadas garantem uma resposta rápida e um ataque impressionante. Desenvolvida para atender às exigências de músicos de alto nível, a série Signature combina tradição e inovação.',
    featured: true
  },
  {
    id: 4,
    name: 'Prato Istanbul Agop Xist Ion Dark Trash 19"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2099.00,
    oldPrice: 2399.00,
    image: '',
    badge: 'Effect',
    description: 'A série XIST é a que possui mais modelos dentre as linhas da Istanbul Agop. Isso significa que as possibilidades que você pode alcançar com esses pratos não têm fim. Todos os pratos da série são feitos sob técnicas modernas de produção combinadas com processos tradicionais de fabricação de pratos manuais que oferecem aos bateristas uma seleção diversificada de sons, do clássico ao inovador. O Prato Istanbul Agop XIST "ION" Dark Trash 19" tem como característica principal sua complexidade que é diferente de todos os outros pratos da série. Possui resposta rápida ao toque e decay curto, com timbre grave e "trash". Sua complexidade permite que o baterista também possa usá-lo como ride, desde que toque de forma mais suave.',
    featured: true
  },
  {
    id: 5,
    name: 'Chimbal Istanbul Agop Xist Dry Dark Brilliant Hi-Hat 15"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2799.00,
    image: '',
    badge: 'Premium',
    description: 'As linhas "ION", "Dry Dark" e "Dry Dark Brilliant" possuem características sonoras mais particulares, com inclinação para ritmos mais modernos, como Worship, Drum N\' Bass e estilos que envolvem misturas com elementos eletrônicos. Têm timbres com corte rápido e decay curto, além de tonalidade mais grave e "trash". O Chimbal Istanbul Agop Xist Dry Dark Brilliant Hi-Hat 15" possui timbre grave, dark e trash, mas com um ataque brilhante e preciso. Prato "top" muito fino, combinado com um prato "bottom" médio-pesado, que também soa muito bem usado como stack. Quando não emparelhados, o prato superior cria um crash explosivo, porém seco.',
    featured: true
  },
  {
    id: 6,
    name: 'Prato Istanbul Agop "Special Jazz Edition" Ride 24"',
    category: 'pratos',
    brand: 'istanbul',
    price: 5699.00,
    image: '',
    badge: 'Premium',
    description: 'O Prato Istanbul Agop "Special Jazz Edition" Ride 24" é uma edição especial desenvolvida especificamente para bateristas de jazz que buscam um som autêntico e versátil. Liga Bronze B20, conhecida por sua durabilidade e qualidade sonora superior. Acabamento tradicional, com martelamento artesanal e lathing refinado, conferindo um visual clássico e sonoridade autêntica. Produção feita à mão na Turquia, garantindo a individualidade de cada peça. Com suas ranhuras características, este ride oferece um som quente, rico em harmônicos e com excelente definição de ponta de baqueta.',
    featured: true
  },
  {
    id: 8,
    name: 'Chimbal Istanbul Agop "Special Jazz Edition" Hi-Hat 14"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3999.00,
    image: '',
    badge: 'Premium',
    description: 'O Chimbal Istanbul Agop "Special Jazz Edition" Hi-Hat 14" faz parte da linha especial desenvolvida para bateristas de jazz que buscam autenticidade sonora. Com liga Bronze B20 e acabamento tradicional com lathing refinado e ranhuras características, oferece um som clássico e versátil. Produzido à mão na Turquia, garante qualidade artesanal e sonoridade única. Perfeito para quem busca aquele "chick" definido e wash controlado do jazz tradicional.',
    featured: true
  },
  {
    id: 9,
    name: 'Chimbal Istanbul Agop Traditional Jazz Hi-Hats 15"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3999.00,
    image: '',
    badge: 'Premium',
    description: 'Istanbul Agop Traditional Jazz Hi-Hats, das versões de 14″ e 15″, mostrando o acabamento tradicional, o trabalho manual com bronze B20 e o look artesanal característico. A série Traditional Jazz é parte da linha Traditional, que exibe excelência artesanal com afinação lathe em ambos os lados, resultando em timbres ricos, ressonantes e altamente musicais',
    featured: false
  },
  {
    id: 10,
    name: 'Chimbal Istanbul Agop Traditional Jazz Hi-Hats 14"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3599.00,
    image: '',
    badge: 'Premium',
    description: 'Istanbul Agop Traditional Jazz Hi-Hats, das versões de 14″ e 15″, mostrando o acabamento tradicional, o trabalho manual com bronze B20 e o look artesanal característico. A série Traditional Jazz é parte da linha Traditional, que exibe excelência artesanal com afinação lathe em ambos os lados, resultando em timbres ricos, ressonantes e altamente musicais',
    featured: false
  },
  {
    id: 11,
    name: 'Prato Istanbul Agop "Mel Lewis" Signature Ride 22"',
    category: 'pratos',
    brand: 'istanbul',
    price: 4499.00,
    image: '',
    badge: 'Signature',
    description: 'Liga (Alloy): Bronze B20 (níquel-estanho), feito à mão e com acabamento polido (brilliant/glossy). Fabricado com base em protótipos usados por Mel Lewis, em prol de autenticidade sonora e estética clássica turca',
    featured: false
  },
  {
    id: 12,
    name: 'Prato Istanbul Agop Traditional Dark Ride 22"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3999.00,
    image: '',
    badge: 'Novo',
    description: 'Istanbul Agop 22″ Traditional Dark Ride, um belo prato feito à mão com acabamento tradicional, ideal para seu visual e sonoridade únicos. Material: Bronze B20 (níquel e estanho). Acabamento: Latonado (lathed) por cima e por baixo, com aparência tradicional, artesanal e visual clássico. Feito à mão: Sim, cada exemplar é hand-hammered por artesãos turcos',
    featured: false
  },
  {
    id: 13,
    name: 'Prato Istanbul Agop Traditional Dark Ride 21"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3699.00,
    image: '',
    badge: 'Novo',
    description: 'Istanbul Agop 21″ Traditional Dark Ride, um belo prato feito à mão com acabamento tradicional, ideal para seu visual e sonoridade únicos. Material: Bronze B20 (níquel e estanho). Acabamento: Latonado (lathed) por cima e por baixo, com aparência tradicional, artesanal e visual clássico. Feito à mão: Sim, cada exemplar é hand-hammered por artesãos turcos',
    featured: false
  },
  {
    id: 14,
    name: 'Prato Istanbul Agop Traditional Dark Crash 24"',
    category: 'pratos',
    brand: 'istanbul',
    price: 4599.00,
    image: '',
    badge: 'Novo',
    description: 'Istanbul Agop 24″ Traditional Dark Crash, um belo prato feito à mão com acabamento tradicional, ideal para seu visual e sonoridade únicos. Material: Bronze B20 (níquel e estanho). Acabamento: Latonado (lathed) por cima e por baixo, com aparência tradicional, artesanal e visual clássico. Feito à mão: Sim, cada exemplar é hand-hammered por artesãos turcos',
    featured: false
  },
  {
    id: 15,
    name: 'Prato Istanbul Agop Traditional Medium Ride 21"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3699.00,
    image: '',
    badge: 'Novo',
    description: 'Istanbul Agop 21″ Traditional Medium Ride, um belo prato feito à mão com acabamento tradicional, ideal para seu visual e sonoridade únicos. Material: Bronze B20 (níquel e estanho). Acabamento: Latonado (lathed) por cima e por baixo, com aparência tradicional, artesanal e visual clássico. Feito à mão: Sim, cada exemplar é hand-hammered por artesãos turcos',
    featured: false
  },
  {
    id: 16,
    name: 'Prato Istanbul Agop Traditional Medium Crash 16"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2149.00,
    image: '',
    badge: 'Novo',
    description: 'A SÉRIE TRADITIONAL - Os pratos da série Traditional são completamente torneados na parte superior e inferior, produzindo tons ricos e quentes e uma presença altamente musical. Eles estão disponíveis em gramaturas que variam de paperthin a heavy, oferecendo uma ampla variedade de opções para complementar qualquer estilo de música. É uma série que tem uma sonoridade versátil, funcionando muito bem para praticamente todos os estilos. CARACTERÍSTICAS DO PRATO - O Prato Istanbul Agop Traditional Medium Crash 16" possui sonoridade média, com espessura também média. É um prato com ataque cortante, que combina muito bem com pratos de diversas séries. Bem pronunciado, possui bom volume e tem timbre diferenciado, mesmo tendo aquela sobra dark que a série Traditional costuma ter como característica marcante. CONSTRUÇÃO DE ALTA QUALIDADE - Cada prato da Istanbul Agop é feito à mão, assegurando não apenas durabilidade, mas também uma sonoridade única que se adapta ao seu estilo musical. A marca Istanbul Agop exemplifica a excelência artesanal da marca, garantindo um instrumento robusto e de destaque em qualquer performance. Transforme suas performances e descubra novas texturas sonoras com o Prato Istanbul Agop Traditional Medium Crash 16"',
    featured: false
  },
  {
    id: 17,
    name: 'Prato Istanbul Agop Traditional Medium Crash 20"',
    category: 'pratos',
    brand: 'istanbul',
    price: 3399.00,
    image: '',
    badge: 'Novo',
    description: 'A SÉRIE TRADITIONAL - Os pratos da série Traditional são completamente torneados na parte superior e inferior, produzindo tons ricos e quentes e uma presença altamente musical. Eles estão disponíveis em gramaturas que variam de paperthin a heavy, oferecendo uma ampla variedade de opções para complementar qualquer estilo de música. É uma série que tem uma sonoridade versátil, funcionando muito bem para praticamente todos os estilos. CARACTERÍSTICAS DO PRATO - O Prato Istanbul Agop Traditional Medium Crash possui sonoridade média, com espessura também média. É um prato com ataque cortante, que combina muito bem com pratos de diversas séries. Bem pronunciado, possui bom volume e tem timbre diferenciado, mesmo tendo aquela sobra dark que a série Traditional costuma ter como característica marcante. CONSTRUÇÃO DE ALTA QUALIDADE - Cada prato da Istanbul Agop é feito à mão, assegurando não apenas durabilidade, mas também uma sonoridade única que se adapta ao seu estilo musical. A marca Istanbul Agop exemplifica a excelência artesanal da marca, garantindo um instrumento robusto e de destaque em qualquer performance. Transforme suas performances e descubra novas texturas sonoras com o Prato Istanbul Agop Traditional Medium Crash 20"',
    featured: false
  },
  {
    id: 18,
    name: 'Prato Istanbul Agop Traditional Medium Crash 19"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2999.00,
    image: '',
    badge: 'Novo',
    description: 'A SÉRIE TRADITIONAL - Os pratos da série Traditional são completamente torneados na parte superior e inferior, produzindo tons ricos e quentes e uma presença altamente musical. Eles estão disponíveis em gramaturas que variam de paperthin a heavy, oferecendo uma ampla variedade de opções para complementar qualquer estilo de música. É uma série que tem uma sonoridade versátil, funcionando muito bem para praticamente todos os estilos. CARACTERÍSTICAS DO PRATO - O Prato Istanbul Agop Traditional Medium Crash possui sonoridade média, com espessura também média. É um prato com ataque cortante, que combina muito bem com pratos de diversas séries. Bem pronunciado, possui bom volume e tem timbre diferenciado, mesmo tendo aquela sobra dark que a série Traditional costuma ter como característica marcante. CONSTRUÇÃO DE ALTA QUALIDADE - Cada prato da Istanbul Agop é feito à mão, assegurando não apenas durabilidade, mas também uma sonoridade única que se adapta ao seu estilo musical. A marca Istanbul Agop exemplifica a excelência artesanal da marca, garantindo um instrumento robusto e de destaque em qualquer performance. Transforme suas performances e descubra novas texturas sonoras com o Prato Istanbul Agop Traditional Medium Crash 19"',
    featured: false
  },
  {
    id: 19,
    name: 'Prato Istanbul Agop Traditional Medium Crash 18"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2499.00,
    image: '',
    badge: 'Novo',
    description: 'A SÉRIE TRADITIONAL - Os pratos da série Traditional são completamente torneados na parte superior e inferior, produzindo tons ricos e quentes e uma presença altamente musical. Eles estão disponíveis em gramaturas que variam de paperthin a heavy, oferecendo uma ampla variedade de opções para complementar qualquer estilo de música. É uma série que tem uma sonoridade versátil, funcionando muito bem para praticamente todos os estilos. CARACTERÍSTICAS DO PRATO - O Prato Istanbul Agop Traditional Medium Crash possui sonoridade média, com espessura também média. É um prato com ataque cortante, que combina muito bem com pratos de diversas séries. Bem pronunciado, possui bom volume e tem timbre diferenciado, mesmo tendo aquela sobra dark que a série Traditional costuma ter como característica marcante. CONSTRUÇÃO DE ALTA QUALIDADE - Cada prato da Istanbul Agop é feito à mão, assegurando não apenas durabilidade, mas também uma sonoridade única que se adapta ao seu estilo musical. A marca Istanbul Agop exemplifica a excelência artesanal da marca, garantindo um instrumento robusto e de destaque em qualquer performance. Transforme suas performances e descubra novas texturas sonoras com o Prato Istanbul Agop Traditional Medium Crash 18"',
    featured: false
  },
  {
    id: 20,
    name: 'Prato Istanbul Agop Traditional Medium Crash 17"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2299.00,
    image: '',
    badge: 'Novo',
    description: 'A SÉRIE TRADITIONAL - Os pratos da série Traditional são completamente torneados na parte superior e inferior, produzindo tons ricos e quentes e uma presença altamente musical. Eles estão disponíveis em gramaturas que variam de paperthin a heavy, oferecendo uma ampla variedade de opções para complementar qualquer estilo de música. É uma série que tem uma sonoridade versátil, funcionando muito bem para praticamente todos os estilos. CARACTERÍSTICAS DO PRATO - O Prato Istanbul Agop Traditional Medium Crash possui sonoridade média, com espessura também média. É um prato com ataque cortante, que combina muito bem com pratos de diversas séries. Bem pronunciado, possui bom volume e tem timbre diferenciado, mesmo tendo aquela sobra dark que a série Traditional costuma ter como característica marcante. CONSTRUÇÃO DE ALTA QUALIDADE - Cada prato da Istanbul Agop é feito à mão, assegurando não apenas durabilidade, mas também uma sonoridade única que se adapta ao seu estilo musical. A marca Istanbul Agop exemplifica a excelência artesanal da marca, garantindo um instrumento robusto e de destaque em qualquer performance. Transforme suas performances e descubra novas texturas sonoras com o Prato Istanbul Agop Traditional Medium Crash 17"',
    featured: false
  },
  {
    id: 7,
    name: 'Crash Istanbul Agop Xist Power Brilliant 22"',
    category: 'pratos',
    brand: 'istanbul',
    price: 2999.00,
    image: '',
    badge: 'Novo',
    description: 'Prato crash com projeção e brilho excepcional da série Xist. Com acabamento brilhante e peso médio-pesado, oferece alta projeção e corte para performances que exigem volume. Ideal para rock, metal e estilos mais enérgicos.',
    featured: true
  },
  {
    id: 21,
    name: 'Caixa Pinguim Real Alumínio 14x6,5"',
    category: 'caixas',
    brand: 'pinguim',
    price: 2099.00,
    image: '',
    images: [
      '/produtos/pinguim-1.jpg',
      '/produtos/pinguim-2.jpg',
      '/produtos/pinguim-3.jpg',
      '/produtos/pinguim-4.jpg',
      '/produtos/pinguim-5.jpg',
      '/produtos/pinguim-6.jpg',
      '/produtos/pinguim-7.jpg',
    ],
    badge: 'Destaque',
    description: 'Caixa profissional em alumínio com som definido',
    featured: true
  },
  {
    id: 23,
    name: 'Pedal Duplo DW 9002',
    category: 'ferragens',
    brand: 'dw',
    price: 4999.00,
    image: '',
    badge: 'Premium',
    description: 'Pedal duplo profissional de alta performance',
    featured: false
  },
  {
    id: 24,
    name: 'Baqueta Wincent 5B Precision (W-5BP)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5B linha Precision em madeira hickory selecionada, equilíbrio perfeito e durabilidade superior',
    featured: true
  },
  {
    id: 25,
    name: 'Baqueta Wincent SD2 (W-SD2)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional SD2 Round Tip em madeira hickory, versátil para todos os estilos',
    featured: false
  },
  {
    id: 26,
    name: 'Baqueta Wincent 55F (W-55F)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 55F Standard em madeira hickory selecionada',
    featured: false
  },
  {
    id: 27,
    name: 'Baqueta Wincent 7A (W-7A)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 7A Standard em madeira hickory, leve e ágil',
    featured: true
  },
  {
    id: 28,
    name: 'Baqueta Wincent ROCK (W-ROCK)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional ROCK em madeira hickory, resistente para toques pesados',
    featured: false
  },
  {
    id: 29,
    name: 'Baqueta Wincent 5BXL (W-5BXL)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5B Extra Long em madeira hickory, maior alcance e potência',
    featured: true
  },
  {
    id: 30,
    name: 'Baqueta Wincent 5AXL (W-5AXL)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5A Extra Long em madeira hickory selecionada',
    featured: false
  },
  {
    id: 31,
    name: 'Baqueta Wincent 5B Colors White Standard (W-5BCW)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5B acabamento branco em madeira hickory',
    featured: false
  },
  {
    id: 32,
    name: 'Baqueta Wincent 5A (W-5A)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5A Standard em madeira hickory, versátil e equilibrada',
    featured: true
  },
  {
    id: 33,
    name: 'Baqueta Dynabeat 5A (W-BD5A)',
    category: 'baquetas',
    brand: 'dynabeat',
    price: 80.00,
    image: '',
    description: 'Baqueta linha Dynabeat 5A em madeira hickory, excelente custo-benefício',
    featured: false
  },
  {
    id: 34,
    name: 'Baqueta Wincent 5A Colors Black Standard (W-5ACB)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5A acabamento preto em madeira hickory',
    featured: false
  },
  {
    id: 35,
    name: 'Wincent Pro Brushes 33M (W-33M)',
    category: 'baquetas',
    brand: 'wincent',
    price: 310.00,
    image: '',
    description: 'Vassoura profissional Wincent 33M Medium com cerdas retráteis',
    featured: false
  },
  {
    id: 36,
    name: 'Wincent Pro Bamboo Rods 19A (W-19A)',
    category: 'baquetas',
    brand: 'wincent',
    price: 170.00,
    image: '',
    description: 'Rods de bambu profissionais Wincent 19A, som suave e articulado',
    featured: false
  },
  {
    id: 37,
    name: 'Wincent Mallets Dual Soft (W-DS)',
    category: 'baquetas',
    brand: 'wincent',
    price: 310.00,
    image: '',
    description: 'Mallets profissionais Dual Soft com cabeça macia para sons suaves',
    featured: false
  },
  {
    id: 38,
    name: 'Baqueta Wincent 5B Colors Black Standard (W-5BCB)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5B acabamento preto em madeira hickory',
    featured: false
  },
  {
    id: 39,
    name: 'Baqueta Dynabeat 5B (W-BD5B)',
    category: 'baquetas',
    brand: 'dynabeat',
    price: 80.00,
    image: '',
    description: 'Baqueta linha Dynabeat 5B em madeira hickory, ótimo custo-benefício',
    featured: false
  },
  {
    id: 40,
    name: 'Baqueta Wincent SD4 (W-SD4)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional SD4 Barrel Tip em madeira hickory selecionada',
    featured: false
  },
  {
    id: 41,
    name: 'Wincent Pad de estudo 6"',
    category: 'acessorios',
    brand: 'wincent',
    price: 280.00,
    image: '',
    description: 'Pad de estudo Wincent 6 polegadas com superfície realista para prática',
    featured: false
  },
  {
    id: 42,
    name: 'Wincent Mallets Swoosh Soft (W-SS)',
    category: 'baquetas',
    brand: 'wincent',
    price: 310.00,
    image: '',
    description: 'Mallets profissionais Swoosh Soft para sons suaves e expressivos',
    featured: false
  },
  {
    id: 43,
    name: 'Baqueta Wincent 5A Colors White Standard (W-5ACW)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5A acabamento branco em madeira hickory',
    featured: false
  },
  {
    id: 44,
    name: 'Wincent Pro Bamboo Rods 19P (W-19P)',
    category: 'baquetas',
    brand: 'wincent',
    price: 170.00,
    image: '',
    description: 'Rods de bambu profissionais Wincent 19P com som equilibrado',
    featured: false
  },
  {
    id: 45,
    name: 'Baqueta Wincent 5A JAZZ (W-5AJ)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5A JAZZ em madeira hickory para jazz e estilos leves',
    featured: false
  },
  {
    id: 46,
    name: 'Baqueta Wincent 5B Standard (W-5B)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5B Standard em madeira hickory, versátil para todos os estilos',
    featured: false
  },
  {
    id: 47,
    name: 'Baqueta Wincent 5A Precision (W-5AP)',
    category: 'baquetas',
    brand: 'wincent',
    price: 119.00,
    image: '',
    description: 'Baqueta profissional 5A linha Precision em madeira hickory selecionada',
    featured: false
  },
  {
    id: 48,
    name: 'Wincent Pro Brushes 40 Heavy (W-40H)',
    category: 'baquetas',
    brand: 'wincent',
    price: 310.00,
    image: '',
    description: 'Vassoura profissional Wincent 40 Heavy com cerdas retráteis para volume intenso',
    featured: false
  },
  {
    id: 49,
    name: 'Wincent Pro Bamboo Rods 19R (W-19R)',
    category: 'baquetas',
    brand: 'wincent',
    price: 170.00,
    image: '',
    description: 'Rods de bambu profissionais Wincent 19R com excelente controle',
    featured: false
  },
  {
    id: 50,
    name: 'Wincent Pro Brushes 29 Light (W-29L)',
    category: 'baquetas',
    brand: 'wincent',
    price: 310.00,
    image: '',
    description: 'Vassoura profissional Wincent 29 Light com cerdas retráteis para sons delicados',
    featured: false
  },
  {
    id: 51,
    name: 'Baqueta Dynabeat 7A (W-BD7A)',
    category: 'baquetas',
    brand: 'dynabeat',
    price: 80.00,
    image: '',
    description: 'Baqueta linha Dynabeat 7A em madeira hickory, leve e ágil com ótimo custo-benefício',
    featured: false
  },
  {
    id: 52,
    name: 'Baqueta Dynabeat 2B (W-BD2B)',
    category: 'baquetas',
    brand: 'dynabeat',
    price: 80.00,
    image: '',
    description: 'Baqueta linha Dynabeat 2B em madeira hickory americana, extra pesada com excelente custo-benefício',
    featured: false
  },
  {
    id: 53,
    name: 'RockKey Prime - Chave de Afinação',
    category: 'acessorios',
    brand: 'rockkey',
    price: 50.00,
    image: '',
    description: 'Chave de afinação profissional RockKey Prime com design ergonômico',
    featured: false
  },
  {
    id: 54,
    name: 'Caixa Pinguim Pollar 14x5,0" Madrepérola',
    category: 'caixas',
    brand: 'pinguim',
    price: 2699.00,
    image: '',
    badge: 'Destaque',
    description: 'Caixa Pinguim Pollar 14x5,0" com acabamento em Madrepérola. Corpo em Cedro e Eucalipto em 03 folhas de 3mm cada, anéis de reforço em 02 folhas de 3mm cada, aros Power Hoop 2,3mm e abafador interno. Acabamento exclusivo em Madrepérola.',
    featured: true
  },
  {
    id: 55,
    name: 'Caixa Pinguim Ice 14x5" Alumínio Cromado',
    category: 'caixas',
    brand: 'pinguim',
    price: 1899.00,
    image: '',
    badge: 'Novo',
    description: 'Caixa Pinguim Ice 14x5" em Alumínio Cromado com abafador interno. Corpo em alumínio de 1,8mm, aros Power Hoop 2,3mm e acabamento cromado de alta qualidade.',
    featured: true
  },
  {
    id: 56,
    name: 'Caixa Pinguim Ice 14x6,5" Alumínio Cromado',
    category: 'caixas',
    brand: 'pinguim',
    price: 1999.00,
    image: '',
    badge: 'Novo',
    description: 'Caixa Pinguim Ice 14x6,5" em Alumínio Cromado com abafador interno. Corpo em alumínio de 1,8mm, aros Power Hoop 2,3mm e acabamento cromado de alta qualidade.',
    featured: true
  },
  {
    id: 61,
    name: 'Caixa Pinguim Real 14x5,5" Cobre Martelado',
    category: 'caixas',
    brand: 'pinguim',
    price: 3499.00,
    image: '',
    badge: 'Destaque',
    description: 'Caixa Pinguim Real 14x5,5" em Cobre Martelado com abafador interno. Corpo em cobre de 1,2mm com corpo martelado, aros Power Hoop 2,3mm. Acabamento em cobre único e sofisticado.',
    featured: true
  },
  {
    id: 60,
    name: 'Caixa Pinguim Real 14x5,5" Latão Martelado',
    category: 'caixas',
    brand: 'pinguim',
    price: 3399.00,
    image: '',
    badge: 'Destaque',
    description: 'Caixa Pinguim Real 14x5,5" em Latão Martelado com abafador interno. Corpo em latão de 1,2mm com corpo martelado, aros Power Hoop 2,3mm. Acabamento dourado único e elegante.',
    featured: true
  },
  {
    id: 59,
    name: 'Caixa Pinguim Imperador 14x6,5" Alumínio Preto Fosco',
    category: 'caixas',
    brand: 'pinguim',
    price: 1999.00,
    image: '',
    badge: 'Novo',
    description: 'Caixa Pinguim Imperador 14x6,5" em Alumínio Preto Fosco com abafador interno. Corpo em alumínio de 1,8mm, aros Power Hoop 2,3mm e acabamento exclusivo em preto fosco.',
    featured: true
  },
  {
    id: 58,
    name: 'Caixa Pinguim Imperador 14x5" Alumínio Preto Fosco',
    category: 'caixas',
    brand: 'pinguim',
    price: 1899.00,
    image: '',
    badge: 'Novo',
    description: 'Caixa Pinguim Imperador 14x5" em Alumínio Preto Fosco com abafador interno. Corpo em alumínio de 1,8mm, aros Power Hoop 2,3mm e acabamento exclusivo em preto fosco.',
    featured: true
  },
  {
    id: 57,
    name: 'Caixa Piccolo Pinguim Imperador 13x3,5" Alumínio Preto Fosco',
    category: 'caixas',
    brand: 'pinguim',
    price: 1799.00,
    image: '',
    badge: 'Novo',
    description: 'Caixa Piccolo Pinguim Imperador 13x3,5" em Alumínio Preto Fosco. Corpo em alumínio de 1,8mm, aros Power Hoop 2,3mm e acabamento exclusivo em preto fosco.',
    featured: true
  },
];

/**
 * Lista única de categorias: menus, rodapé, admin e páginas leem daqui.
 * Uma categoria só aparece nos menus quando tem produto; sem produto ela vira encomenda.
 */
export const categories = [
  { id: 'baterias', name: 'Baterias' },
  { id: 'pratos', name: 'Pratos' },
  { id: 'caixas', name: 'Caixas' },
  { id: 'peles', name: 'Peles' },
  { id: 'baquetas', name: 'Baquetas' },
  { id: 'acessorios', name: 'Acessórios' },
  { id: 'ferragens', name: 'Ferragens' },
  { id: 'bags', name: 'Bags, Cases e Capas' },
  { id: 'pecas', name: 'Peças de Reparo e Manutenção' },
  { id: 'estudo', name: 'Estudo' },
  { id: 'cajon', name: 'Cajón' },
  { id: 'kids', name: 'Kids' },
  { id: 'livros', name: 'Livros' },
];

export function categoryName(id: string): string {
  return categories.find(c => c.id === id)?.name ?? id.charAt(0).toUpperCase() + id.slice(1);
}

export function formatPrice(price: number): string {
  return price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

// Condições comerciais exibidas na loja (benefícios, cards, carrinho, orçamentos e descrições do Google).
// Hoje: sem desconto no Pix e até 10x sem juros no cartão (Natal). Com `pixDiscount` em 0 o site esconde
// tudo que fala de preço no Pix; para voltar a ter desconto, ponha o percentual (ex.: 0.05 = 5%).
// Fora de campanha a condição costumava ser 5% no Pix ou até 6x sem juros.
export const paymentTerms = {
  pixDiscount: 0,
  maxInstallments: 10,
};

export type Campaign = {
  name: string;
  /** Último dia, como aparece no site ("24/12") */
  until: string;
  /** Classe do tema no <body>: cores e enfeites em app/globals.css */
  theme: 'black-november' | 'natal';
  /** Arte de capa da home (em public/fotos). Sem arte, a home mantém o carrossel com as cores da campanha */
  banner?: { src: string; alt: string };
};

/**
 * Campanha ativa: barra do topo, capa da home, faixa de benefícios e quadro do produto.
 * null = sem campanha (revise também `paymentTerms`).
 */
export const campaign: Campaign | null = {
  name: 'Natal Vintage',
  until: '24/12',
  theme: 'natal',
  banner: {
    src: '/fotos/natal-banner-pearl.jpg',
    alt: 'Natal na Vintage Drum Shop: promoção de até 10x sem juros. Bateria Pearl azul no palco, com árvore de Natal e presentes. Renove seu setup!',
  },
};

/**
 * Logo do cabeçalho: no Natal, a versão com gorro de Papai Noel no prato de ataque.
 * O gorro deixa a imagem mais alta, então ela ganha um pouco de altura para a logo não encolher.
 */
export const headerLogo = campaign?.theme === 'natal'
  ? { src: '/logo-vintage-header-natal.png', width: 88, height: 75, className: 'h-[53px] w-auto md:h-[75px]' }
  : { src: '/logo-vintage-header.png', width: 89, height: 68, className: 'h-12 w-auto md:h-[68px]' };

/** Existe desconto no Pix? Sem ele, preço no Pix = preço normal e o site não fala em "no Pix". */
export const hasPixDiscount = paymentTerms.pixDiscount > 0;

/** Condição em uma frase, para as descrições do Google: "Até 10x sem juros no cartão" (ou "… ou 5% no Pix"). */
export const paymentTermsText = hasPixDiscount
  ? `Até ${paymentTerms.maxInstallments}x sem juros ou ${Math.round(paymentTerms.pixDiscount * 100)}% no Pix`
  : `Até ${paymentTerms.maxInstallments}x sem juros no cartão`;

/** Rótulo único da condição do Pix, usado em toda a loja (o desconto vale só no Pix). */
export const pixOffLabel = `${Math.round(paymentTerms.pixDiscount * 100)}% OFF`;

export function pixPrice(price: number): number {
  return Math.round(price * (1 - paymentTerms.pixDiscount) * 100) / 100;
}

export function discountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round((1 - price / oldPrice) * 100);
}

/** Endereço público da loja, para links em mensagens (WhatsApp) e metadados. */
export const siteUrl = 'https://www.vintagedrumshop.com.br';

/** Só a produção entra no Google; staging e prévias ficam fora (evita conteúdo duplicado) */
export const isProductionSite = process.env.VERCEL_ENV === 'production';

/** Nome em formato de URL: 'Chimbal Istanbul Agop Xist 14"' → 'chimbal-istanbul-agop-xist-14' */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
}

/**
 * Caminho do produto com o nome na URL (/produto/150-set-de-pratos-istanbul...):
 * o Google lê as palavras da URL. O número na frente continua identificando o produto,
 * então /produto/150 antigo ainda funciona (e redireciona para este).
 */
/** Bateria/produto feito sob encomenda (selo "Custom" no admin): orçamento pelo WhatsApp */
export function isCustomOrder(p: { badge?: string | null }): boolean {
  return p.badge === 'Custom';
}

/** Sem preço definido (0) ou custom: o site mostra "preço sob consulta" e leva ao WhatsApp */
export function isPriceOnRequest(p: { price: number; badge?: string | null }): boolean {
  return !(p.price > 0) || isCustomOrder(p);
}

export function productPath(p: { id: number; name: string }): string {
  return `/produto/${p.id}-${slugify(p.name)}`;
}

export function productUrl(p: { id: number; name: string }): string {
  return `${siteUrl}${productPath(p)}`;
}

/** URL absoluta de uma imagem do site (as do Supabase/Vercel Blob já são absolutas) */
export function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`;
}

export const contactInfo = {
  phone: '+55 11 94739-7347',
  phoneFormatted: '(11) 94739-7347',
  whatsapp: 'https://wa.me/5511947397347',
  email: 'contato@vintagedrumshop.com.br',
  // Trocas, devoluções e problemas com pedido
  sacEmail: 'sac@vintagedrumshop.com.br',
  instagram: 'https://www.instagram.com/vintage.drumshop',
  instagramHandle: '@vintage.drumshop',
  // Link do Perfil da Empresa no Google que abre direto a caixa de avaliação
  googleReview: 'https://g.page/r/CTTd5zG1AjGqEBM/review',
  address: 'São Paulo - SP',
  hours: 'Seg-Sex: 9h-18h | Sáb: 9h-13h'
};
// Produtos sem foto (ex.: fallback estático) usam o logo em vez de <img src=""> quebrado
export function productImage(src?: string): string {
  return src || '/placeholder-produto.jpg';
}

/**
 * Ordem da loja: primeiro os produtos fixados à mão (sortOrder 1, 2, 3...), depois o resto na
 * ordem em que chegou (mais novos primeiro) e, por último, os esgotados. A ordenação é estável.
 */
export function sortForShop<T extends { sortOrder?: number | null; soldOut?: boolean }>(list: T[]): T[] {
  const rank = (p: T) => (typeof p.sortOrder === 'number' ? p.sortOrder : Number.POSITIVE_INFINITY);
  return soldOutLast([...list].sort((a, b) => {
    const ra = rank(a); const rb = rank(b);
    return ra === rb ? 0 : ra < rb ? -1 : 1;
  }));
}

/**
 * Versão enxuta do produto para listas: só o que os cartões, a busca e o carrinho usam.
 * Fica de fora o que só a página do produto precisa (abas, galeria, vídeos). Sem isso, cada
 * página da loja carregava e gravava no cache ~220 KB de dados de produtos que ninguém via.
 * `descriptionChars` corta a descrição (0 = sem descrição, ela chega depois pela API).
 */
export function toShopCard(p: Product, descriptionChars: number | null = 0): Product {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    brand: p.brand,
    price: p.price,
    oldPrice: p.oldPrice,
    image: p.image,
    badge: p.badge,
    featured: p.featured,
    soldOut: p.soldOut,
    audio: p.audio,
    sortOrder: p.sortOrder,
    description: descriptionChars === null ? p.description : p.description.slice(0, descriptionChars),
  };
}

/** Mantém a ordem original, mas manda os produtos esgotados para o final da lista. */
export function soldOutLast<T extends { soldOut?: boolean }>(list: T[]): T[] {
  return [...list].sort((a, b) => Number(!!a.soldOut) - Number(!!b.soldOut));
}
