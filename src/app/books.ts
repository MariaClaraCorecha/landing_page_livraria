export type Category = 'Ficção' | 'Fantasia' | 'Não-ficção' | 'Poesia' | 'Infantil' | 'Clássicos';

export type CoverStyle = 'stripes' | 'circle' | 'arch' | 'grid' | 'wave' | 'frame';

export interface Book {
  id: number;
  title: string;
  author: string;
  category: Category;
  price: number;
  oldPrice?: number;
  rating: number;
  cover: { bg: string; fg: string; accent: string; style: CoverStyle };
  tag?: 'Lançamento' | 'Mais vendido' | 'Pré-venda' | 'Oferta';
}

export const CATEGORIES: Category[] = [
  'Ficção',
  'Fantasia',
  'Não-ficção',
  'Poesia',
  'Infantil',
  'Clássicos',
];

export const BOOKS: Book[] = [
  {
    id: 1,
    title: 'O Farol das Horas Lentas',
    author: 'Helena Vasconcelos',
    category: 'Ficção',
    price: 64.9,
    rating: 4.8,
    tag: 'Mais vendido',
    cover: { bg: '#1f3b4d', fg: '#f4e4c1', accent: '#e8a33d', style: 'circle' },
  },
  {
    id: 2,
    title: 'Mapas de Lugar Nenhum',
    author: 'Tomás Arantes',
    category: 'Fantasia',
    price: 79.9,
    rating: 4.6,
    tag: 'Lançamento',
    cover: { bg: '#2f5d50', fg: '#f6efe2', accent: '#c9973f', style: 'arch' },
  },
  {
    id: 3,
    title: 'Pequena Teoria do Café',
    author: 'Lúcia Montenegro',
    category: 'Não-ficção',
    price: 49.9,
    oldPrice: 62.9,
    rating: 4.5,
    tag: 'Oferta',
    cover: { bg: '#8b3a2f', fg: '#fbeee0', accent: '#f2c79b', style: 'stripes' },
  },
  {
    id: 4,
    title: 'Sal, Vento e Outras Cartas',
    author: 'Rafael Quintana',
    category: 'Poesia',
    price: 42.0,
    rating: 4.9,
    cover: { bg: '#e9dcc7', fg: '#3a2a22', accent: '#8b3a2f', style: 'wave' },
  },
  {
    id: 5,
    title: 'A Raposa que Colecionava Nuvens',
    author: 'Bia Salgueiro',
    category: 'Infantil',
    price: 38.9,
    rating: 5.0,
    tag: 'Mais vendido',
    cover: { bg: '#f2b84b', fg: '#3b2416', accent: '#d8572a', style: 'circle' },
  },
  {
    id: 6,
    title: 'Memórias de um Relojoeiro',
    author: 'Augusto Ferraz',
    category: 'Clássicos',
    price: 54.9,
    rating: 4.7,
    cover: { bg: '#2b211c', fg: '#e9d6a8', accent: '#c9973f', style: 'frame' },
  },
  {
    id: 7,
    title: 'Cidades Submersas',
    author: 'Marina Okamoto',
    category: 'Fantasia',
    price: 72.5,
    rating: 4.4,
    tag: 'Pré-venda',
    cover: { bg: '#3d3a6b', fg: '#f1ecff', accent: '#7fd1c4', style: 'grid' },
  },
  {
    id: 8,
    title: 'O Ofício de Escutar',
    author: 'Daniel Borges',
    category: 'Não-ficção',
    price: 58.0,
    rating: 4.6,
    cover: { bg: '#c9d6c4', fg: '#1f3a30', accent: '#2f5d50', style: 'stripes' },
  },
  {
    id: 9,
    title: 'Tudo que a Chuva Leva',
    author: 'Clara Medeiros',
    category: 'Ficção',
    price: 59.9,
    oldPrice: 69.9,
    rating: 4.3,
    tag: 'Oferta',
    cover: { bg: '#5a6f8c', fg: '#f7f1e6', accent: '#f0c36b', style: 'wave' },
  },
  {
    id: 10,
    title: 'Versos para Acordar',
    author: 'Iara Nogueira',
    category: 'Poesia',
    price: 36.9,
    rating: 4.8,
    cover: { bg: '#d8572a', fg: '#fff4e6', accent: '#2b211c', style: 'arch' },
  },
  {
    id: 11,
    title: 'O Jardim de Dom Casimiro',
    author: 'Joaquim Pereira Lemos',
    category: 'Clássicos',
    price: 34.9,
    rating: 4.5,
    cover: { bg: '#5b2a3c', fg: '#f6e3c9', accent: '#d9a441', style: 'frame' },
  },
  {
    id: 12,
    title: 'Dragões não Usam Meias',
    author: 'Pedro Lins',
    category: 'Infantil',
    price: 44.9,
    rating: 4.9,
    tag: 'Lançamento',
    cover: { bg: '#7fb69e', fg: '#20322b', accent: '#f2b84b', style: 'grid' },
  },
];
