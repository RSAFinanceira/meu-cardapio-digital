const restaurante = {
  nome: "Black Grill House",
  slogan: "Churrasco de verdade para quem entende",
  logo: "🔥",
  cor: "#e65c00",
  telefone: "(11) 97777-6666",
  whatsapp: "5511977776666",
  horario: "Ter–Dom: 12h–00h | Segunda: Fechado",
  endereco: "Rua Augusta, 789 – Consolação",
};

const categorias = [
  {
    id: "cortes",
    nome: "Cortes Nobres",
    icone: "🥩",
    itens: [
      { id: 1, nome: "Ancho Black Angus", descricao: "400g de entrecôte maturado 21 dias, grelhado na brasa com sal grosso", preco: 129.9, imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80", destaque: true },
      { id: 2, nome: "Picanha na Brasa", descricao: "500g de picanha nacional selecionada com alho negro e chimichurri", preco: 109.9, imagem: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80", destaque: false },
      { id: 3, nome: "T-Bone Premium", descricao: "600g de contrafilé com filé mignon separados pelo osso, maturado a seco", preco: 149.9, imagem: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80", destaque: false },
    ],
  },
  {
    id: "acompanhamentos",
    nome: "Acompanhamentos",
    icone: "🫘",
    itens: [
      { id: 4, nome: "Farofa da Casa", descricao: "Farofa de mandioca com bacon, ovos, cebolinha e alho torrado", preco: 29.9, imagem: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80", destaque: true },
      { id: 5, nome: "Batatas Rústicas", descricao: "Batatas assadas com alecrim, azeite e flor de sal", preco: 24.9, imagem: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&q=80", destaque: false },
      { id: 6, nome: "Arroz de Brasa", descricao: "Arroz refogado com tutano, ervas e toucinho defumado", preco: 27.9, imagem: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=400&q=80", destaque: false },
    ],
  },
  {
    id: "entradas",
    nome: "Entradas",
    icone: "🧄",
    itens: [
      { id: 7, nome: "Linguiça Artesanal", descricao: "Linguiça toscana defumada na brasa, servida com mostarda dijon e pão de alho", preco: 42.9, imagem: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", destaque: true },
      { id: 8, nome: "Costela Bovina Fatiada", descricao: "Costela assada por 12h, desfiada e servida em tábua rústica", preco: 59.9, imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80", destaque: false },
    ],
  },
  {
    id: "bebidas",
    nome: "Bebidas",
    icone: "🍺",
    itens: [
      { id: 9, nome: "Chopp Artesanal", descricao: "IPA ou Pilsen — 400ml gelado no copo americano", preco: 19.9, imagem: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80", destaque: true },
      { id: 10, nome: "Whisky Highball", descricao: "Bourbon com gelo grande e água com gás — 200ml", preco: 34.9, imagem: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&q=80", destaque: false },
      { id: 11, nome: "Refrigerante Lata", descricao: "Coca-Cola, Guaraná ou Água Tônica — 350ml", preco: 8.9, imagem: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400&q=80", destaque: false },
    ],
  },
];
