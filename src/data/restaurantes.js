// Fotos do Unsplash. A função monta o endereço já no tamanho certo.
export const foto = (id, largura, altura) =>
  `https://images.unsplash.com/photo-${id}?w=${largura}&h=${altura}&fit=crop&q=80`

const restaurantes = [
  {
    id: 1,
    nome: 'Hioki Sushi',
    tipo: 'Japonesa',
    destaque: true,
    nota: 4.9,
    capa: '1579871494447-9811cf80d66c',
    descricao:
      'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!',
    cardapio: [
      { id: 1, nome: 'Barca Hioki', foto: '1611143669185-af224c5e3252', preco: 129.9, descricao: 'Combinado com 40 peças: sashimis, niguiris, uramakis e hot rolls. Ideal para dividir com a família ou com os amigos.' },
      { id: 2, nome: 'Hot Roll', foto: '1617196035154-1e7e6e28b0db', preco: 34.9, descricao: 'Rolinhos empanados e fritos na hora, recheados com salmão e cream cheese, finalizados com molho tarê e cebolinha.' },
      { id: 3, nome: 'Uramaki de Salmão', foto: '1635526910429-051cf1ed127e', preco: 38.9, descricao: 'Arroz por fora, alga por dentro e recheio de salmão fresco com pepino. Coberto com gergelim tostado. 10 peças.' },
      { id: 4, nome: 'Niguiri de Salmão', foto: '1562158074-d49fbeffcc91', preco: 29.9, descricao: 'Bolinhos de arroz temperado cobertos por fatias generosas de salmão. Simples, leve e muito saboroso. 6 peças.' },
      { id: 5, nome: 'Hossomaki Sake', foto: '1617196034738-26c5f7c977ce', preco: 24.9, descricao: 'Rolinhos finos de alga e arroz com salmão no centro. A pedida certa para quem gosta do clássico. 8 peças.' },
      { id: 6, nome: 'Sushi Especial', foto: '1617196034183-421b4917c92d', preco: 42.9, descricao: 'Seleção do chef com peças de salmão maçaricado, cream cheese e molho especial da casa. 10 peças.' }
    ]
  },
  {
    id: 2,
    nome: 'La Dolce Vita Trattoria',
    tipo: 'Italiana',
    nota: 4.6,
    capa: '1563379926898-05f4575a45d8',
    descricao:
      'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
    cardapio: [
      { id: 1, nome: 'Spaghetti ai Frutti di Mare', foto: '1563379926898-05f4575a45d8', preco: 79.9, descricao: 'Espaguete com camarão, lula e mexilhões ao molho de tomate fresco, alho e um toque de vinho branco.' },
      { id: 2, nome: 'Fettuccine Primavera', foto: '1473093226795-af9932fe5856', preco: 54.9, descricao: 'Fettuccine artesanal com legumes da estação salteados no azeite, alho e parmesão ralado na hora.' },
      { id: 3, nome: 'Penne all\'Arrabbiata', foto: '1676300184847-4ee4030409c0', preco: 49.9, descricao: 'Penne ao molho de tomate apimentado com alho e salsinha. Para quem gosta de um prato com personalidade.' },
      { id: 4, nome: 'Spaghetti alla Puttanesca', foto: '1597131628347-c769fc631754', preco: 52.9, descricao: 'Espaguete com molho de tomate, azeitonas pretas, alcaparras e anchovas. Um clássico do sul da Itália.' },
      { id: 5, nome: 'Spaghetti al Pesto', foto: '1567608285969-48e4bbe0d399', preco: 51.9, descricao: 'Espaguete envolvido em pesto de manjericão fresco, pinoli, parmesão e azeite extravirgem.' },
      { id: 6, nome: 'Penne alla Panna', foto: '1555949258-eb67b1ef0ceb', preco: 48.9, descricao: 'Penne em molho cremoso de creme de leite e parmesão, com tomate e ervas. Conforto em forma de massa.' }
    ]
  },
  {
    id: 3,
    nome: 'Forno di Napoli',
    tipo: 'Pizzaria',
    nota: 4.7,
    capa: '1579751626657-72bc17010498',
    descricao:
      'Pizzas de massa leve e borda aerada, assadas no forno a lenha como em Nápoles. Ingredientes frescos, molho de tomate da casa e mussarela de qualidade. Chega quentinha na sua porta!',
    cardapio: [
      { id: 1, nome: 'Pizza Marguerita', foto: '1574071318508-1cdbab80d002', preco: 60.9, descricao: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!' },
      { id: 2, nome: 'Pizza Pepperoni', foto: '1534308983496-4fabb1a015ee', preco: 66.9, descricao: 'Molho de tomate, mussarela e fatias generosas de pepperoni levemente picante. A favorita da casa.' },
      { id: 3, nome: 'Pizza Calabresa', foto: '1604382354936-07c5d9983bd3', preco: 58.9, descricao: 'Calabresa fatiada, cebola roxa, mussarela e orégano sobre o nosso molho de tomate artesanal.' },
      { id: 4, nome: 'Pizza Napolitana', foto: '1579751626657-72bc17010498', preco: 64.9, descricao: 'Massa de fermentação longa, tomate, mussarela de búfala e manjericão. Assada em 90 segundos no forno a lenha.' },
      { id: 5, nome: 'Pizza da Casa', foto: '1513104890138-7c749659a591', preco: 72.9, descricao: 'Molho de tomate, mussarela, presunto, champignon, azeitonas e pimentão. Uma pizza completa e caprichada.' },
      { id: 6, nome: 'Pizza Diavola', foto: '1611915365928-565c527a0590', preco: 68.9, descricao: 'Salame picante, mussarela, pimenta calabresa e mel. Doce e picante na medida certa.' }
    ]
  },
  {
    id: 4,
    nome: 'Burger Hub',
    tipo: 'Hambúrguer',
    nota: 4.5,
    capa: '1561758033-d89a9ad46330',
    descricao:
      'Hambúrgueres artesanais com blend próprio, pão brioche e molhos da casa. Batata frita sequinha e combos para matar a fome de verdade. Do nosso grill direto para a sua mesa.',
    cardapio: [
      { id: 1, nome: 'Classic Burger', foto: '1571091718767-18b5b1457add', preco: 32.9, descricao: 'Blend de 160 g, queijo prato, alface, tomate, cebola roxa e maionese da casa no pão brioche.' },
      { id: 2, nome: 'Cheddar Duplo', foto: '1572802419224-296b0aeee0d9', preco: 42.9, descricao: 'Dois blends de 120 g, muito cheddar derretido, picles e molho especial. Para quem tem fome de verdade.' },
      { id: 3, nome: 'Smash Bacon', foto: '1568901346375-23c9450c58cd', preco: 38.9, descricao: 'Dois smash burgers bem selados, bacon crocante, queijo e cebola caramelizada no pão macio.' },
      { id: 4, nome: 'Burger Especial', foto: '1549611016-3a70d82b5040', preco: 44.9, descricao: 'Blend de 180 g, queijo suíço, repolho roxo, cebola crispy e molho barbecue defumado.' },
      { id: 5, nome: 'Salad Burger', foto: '1610970878459-a0e464d7592b', preco: 34.9, descricao: 'Blend de 160 g, queijo, alface americana, tomate e picles. Leve, fresco e cheio de sabor.' },
      { id: 6, nome: 'Combo da Casa', foto: '1551782450-17144efb9c50', preco: 49.9, descricao: 'Classic Burger acompanhado de batata frita rústica e molho de tomate artesanal para mergulhar.' }
    ]
  },
  {
    id: 5,
    nome: 'El Sombrero',
    tipo: 'Mexicana',
    nota: 4.4,
    capa: '1700625916627-16ad4fb0553c',
    descricao:
      'Tacos, tostadas e muito sabor mexicano! Tortilhas macias, carnes bem temperadas, salsas frescas e guacamole feito na hora. Uma festa de cores e temperos para animar o seu dia.',
    cardapio: [
      { id: 1, nome: 'Tacos al Pastor', foto: '1599974579688-8dbdd335c77f', preco: 36.9, descricao: 'Três tacos de porco marinado no achiote, com abacaxi grelhado, cebola, coentro e limão.' },
      { id: 2, nome: 'Tostada de Frango', foto: '1551504734-5ee1c4a1479b', preco: 32.9, descricao: 'Tortilha crocante com frango desfiado, feijão, alface, queijo fresco e creme azedo.' },
      { id: 3, nome: 'Tacos de Camarão', foto: '1613514785940-daed07799d9b', preco: 44.9, descricao: 'Três tacos de camarão empanado, repolho, molho de chipotle e limão. Acompanha uma salsa da casa.' },
      { id: 4, nome: 'Tacos com Salsa Verde', foto: '1615870216519-2f9fa575fa5c', preco: 34.9, descricao: 'Tacos de carne desfiada finalizados com salsa verde de tomatillo, cebola e coentro fresco.' },
      { id: 5, nome: 'Tacos de Carne Asada', foto: '1552332386-f8dd00dc2f85', preco: 39.9, descricao: 'Três tacos de carne grelhada na brasa, guacamole, pico de gallo e rabanete.' },
      { id: 6, nome: 'Tacos de Carnitas', foto: '1683062332605-4e1209d75346', preco: 37.9, descricao: 'Porco cozido lentamente até desmanchar, com cebola roxa em conserva e limão. Três unidades.' }
    ]
  },
  {
    id: 6,
    nome: 'Bistrô Amélie',
    tipo: 'Francesa',
    nota: 4.8,
    capa: '1414235077428-338989a2e8c0',
    descricao:
      'A cozinha clássica francesa preparada com cuidado de bistrô. Quiches, carnes ao ponto, molhos delicados e uma seleção de queijos. Um jantar especial sem sair de casa.',
    cardapio: [
      { id: 1, nome: 'Quiche Lorraine', foto: '1608855238293-a8853e7f7c98', preco: 39.9, descricao: 'Massa amanteigada recheada com creme, ovos, bacon e queijo gruyère. Servida com salada verde.' },
      { id: 2, nome: 'Peixe ao Beurre Blanc', foto: '1579712267685-42da80f60aa4', preco: 84.9, descricao: 'Filé de peixe branco grelhado com molho de manteiga e vinho branco, legumes e ervas frescas.' },
      { id: 3, nome: 'Magret de Pato', foto: '1732206036782-49ae43db8162', preco: 98.9, descricao: 'Peito de pato ao ponto, com molho de frutas vermelhas e purê cremoso de batata.' },
      { id: 4, nome: 'Entrecôte com Fritas', foto: '1778855400007-37cbd89592ef', preco: 89.9, descricao: 'Entrecôte grelhado, manteiga de ervas e batatas fritas finas. O clássico steak frites dos bistrôs.' },
      { id: 5, nome: 'Frutos do Mar à Provençal', foto: '1621327017866-6fb07e6c96ea', preco: 92.9, descricao: 'Camarões e vieiras salteados no azeite com alho, tomate e ervas da Provença.' },
      { id: 6, nome: 'Tábua de Queijos', foto: '1453078977505-10c3e375c2a0', preco: 69.9, descricao: 'Seleção de queijos franceses com geleia, frutas secas e pão rústico. Ótima para compartilhar.' }
    ]
  }
]

export default restaurantes
