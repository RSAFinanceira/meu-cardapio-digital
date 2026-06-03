const restaurante = {
  nome: "Café Jardim",
  slogan: "Momentos doces em cada xícara",
  logo: "☕",
  cor: "#2e7d32",
  telefone: "(11) 98888-7777",
  whatsapp: "5511988887777",
  horario: "Seg–Sex: 07h–20h | Sáb–Dom: 08h–18h",
  endereco: "Av. Paulista, 456 – Bela Vista",
};

const categorias = [
  {
    id: "cafes",
    nome: "Cafés",
    icone: "☕",
    itens: [
      { id: 1, nome: "Espresso Clássico", descricao: "Shot duplo de café arábica especial, cremoso e encorpado", preco: 9.9, imagem: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80", destaque: true },
      { id: 2, nome: "Cappuccino Italiano", descricao: "Espresso com leite vaporizado e espuma fina, polvilhado com canela", preco: 16.9, imagem: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80", destaque: false },
      { id: 3, nome: "Latte Baunilha", descricao: "Espresso suave com leite cremoso e xarope de baunilha artesanal", preco: 19.9, imagem: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=80", destaque: false },
    ],
  },
  {
    id: "paes",
    nome: "Pães & Torradas",
    icone: "🥐",
    itens: [
      { id: 4, nome: "Croissant de Manteiga", descricao: "Folhado francês com manteiga importada, crocante por fora e macio por dentro", preco: 14.9, imagem: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80", destaque: true },
      { id: 5, nome: "Pão de Queijo Mineiro", descricao: "Tradicional de polvilho com queijo minas curado, recém-saído do forno", preco: 8.9, imagem: "https://images.unsplash.com/photo-1598103442097-8b74394b95c7?w=400&q=80", destaque: false },
      { id: 6, nome: "Torrada com Geleias", descricao: "Fatias de pão artesanal com seleção de geleias caseiras e manteiga", preco: 12.9, imagem: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80", destaque: false },
    ],
  },
  {
    id: "bolos",
    nome: "Bolos & Doces",
    icone: "🎂",
    itens: [
      { id: 7, nome: "Bolo de Cenoura", descricao: "Fofinho com cobertura de chocolate meio amargo derretido", preco: 18.9, imagem: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&q=80", destaque: true },
      { id: 8, nome: "Cheesecake de Frutas", descricao: "Base de biscoito com creme de cream cheese e calda de frutas vermelhas", preco: 22.9, imagem: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80", destaque: false },
      { id: 9, nome: "Brownie com Sorvete", descricao: "Brownie quente de chocolate belga com bola de sorvete de creme", preco: 26.9, imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80", destaque: false },
    ],
  },
  {
    id: "bebidas",
    nome: "Bebidas Frias",
    icone: "🧃",
    itens: [
      { id: 10, nome: "Cold Brew", descricao: "Café extraído a frio por 18h, servido com gelo e leite de aveia", preco: 21.9, imagem: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80", destaque: true },
      { id: 11, nome: "Limonada Suíça", descricao: "Limão siciliano batido com leite condensado e gelo triturado", preco: 17.9, imagem: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80", destaque: false },
    ],
  },
];
