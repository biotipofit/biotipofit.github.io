/*
  CONFIGURAÇÃO DO SITE BIOTIPO FIT — é só editar este arquivo.
  ============================================================

  1) LINK DO APP
     Quando o app estiver à venda (ex.: link de checkout da Hotmart),
     troque o "#" abaixo pelo link. Enquanto for "#", o botão mostra "em breve".
*/
window.SITE = {
  linkApp: "#"
};

/*
  2) EQUIPAMENTOS RECOMENDADOS
     Cada produto é um bloco { ... }. Campos:
       nome         : nome do produto
       categoria    : ex. "Elásticos", "Pesos", "Cardio"
       descricao    : 1 frase honesta (sem promessa de resultado)
       preco        : texto livre, ex. "a partir de R$ 49" (pode deixar "")
       shopee       : seu link de afiliado da Shopee (ou "" para esconder o botão)
       mercadolivre : seu link de afiliado do Mercado Livre (ou "" para esconder)
       imagem       : link da foto (opcional, pode deixar "")
       tags         : "casa", "academia", "perder-gordura", "ganhar-massa",
                      "condicionamento", "saude"
       destaque     : true = aparece primeiro
       exemplo      : true = mostra o selo "Exemplo" (apague quando o link for o seu)

     Os links atuais são buscas comuns nas lojas, ainda sem comissão.
     Os preços são referências pesquisadas em dez/2026 e podem mudar.
*/
window.PRODUTOS = [
  {
    nome: "Kit 5 mini bands (faixas elásticas)",
    categoria: "Elásticos",
    descricao: "Cinco intensidades para glúteos, pernas e ombros. Cabe numa gaveta.",
    preco: "a partir de R$ 9",
    shopee: "https://shopee.com.br/search?keyword=kit%205%20mini%20band",
    mercadolivre: "https://lista.mercadolivre.com.br/kit-5-mini-band",
    imagem: "",
    tags: ["casa", "academia", "perder-gordura", "saude", "condicionamento"],
    destaque: true,
    exemplo: true
  },
  {
    nome: "Kit elásticos extensores 11 peças",
    categoria: "Elásticos",
    descricao: "Tubos com alças, âncora de porta e tornozeleiras para treinar o corpo todo em casa.",
    preco: "a partir de R$ 55",
    shopee: "https://shopee.com.br/search?keyword=kit%20extensor%2011%20pe%C3%A7as",
    mercadolivre: "https://lista.mercadolivre.com.br/kit-extensor-elastico-11-pecas",
    imagem: "",
    tags: ["casa", "ganhar-massa", "perder-gordura", "saude", "condicionamento"],
    destaque: true,
    exemplo: true
  },
  {
    nome: "Par de halteres com anilhas (barra oca)",
    categoria: "Pesos",
    descricao: "Barrinhas com anilhas e presilhas: dá para começar leve e ir somando peso.",
    preco: "a partir de R$ 34",
    shopee: "https://shopee.com.br/search?keyword=halter%20barra%20oca%20anilhas",
    mercadolivre: "https://lista.mercadolivre.com.br/halter-barra-oca-anilhas",
    imagem: "",
    tags: ["casa", "ganhar-massa", "saude"],
    destaque: true,
    exemplo: true
  },
  {
    nome: "Kit halteres ajustáveis até 20 kg",
    categoria: "Pesos",
    descricao: "Vira halter, barra curta e kettlebell. Para quem quer evoluir carga em casa.",
    preco: "a partir de R$ 220",
    shopee: "https://shopee.com.br/search?keyword=kit%20halteres%20ajust%C3%A1vel%2020kg",
    mercadolivre: "https://lista.mercadolivre.com.br/kit-halteres-ajustavel-20kg",
    imagem: "",
    tags: ["casa", "ganhar-massa"],
    destaque: false,
    exemplo: true
  },
  {
    nome: "Corda de pular + colchonete",
    categoria: "Cardio",
    descricao: "Cardio em pouco espaço e um apoio confortável para abdominais e alongamento.",
    preco: "a partir de R$ 53",
    shopee: "https://shopee.com.br/search?keyword=corda%20de%20pular%20colchonete",
    mercadolivre: "https://lista.mercadolivre.com.br/kit-corda-de-pular-colchonete",
    imagem: "",
    tags: ["casa", "perder-gordura", "condicionamento", "saude"],
    destaque: false,
    exemplo: true
  },
  {
    nome: "Escada de agilidade + corda de pular",
    categoria: "Cardio",
    descricao: "Para treinos de coordenação e fôlego no quintal, na garagem ou no parque.",
    preco: "a partir de R$ 31",
    shopee: "https://shopee.com.br/search?keyword=escada%20de%20agilidade%20corda",
    mercadolivre: "https://lista.mercadolivre.com.br/escada-de-agilidade-corda-de-pular",
    imagem: "",
    tags: ["casa", "condicionamento", "perder-gordura"],
    destaque: false,
    exemplo: true
  },
  {
    nome: "Kit elásticos + roda abdominal",
    categoria: "Kits",
    descricao: "Elásticos extensores com roda para o core. Um kit para montar o cantinho de treino.",
    preco: "a partir de R$ 87",
    shopee: "https://shopee.com.br/search?keyword=kit%20el%C3%A1sticos%20roda%20abdominal",
    mercadolivre: "https://lista.mercadolivre.com.br/kit-elasticos-roda-abdominal",
    imagem: "",
    tags: ["casa", "ganhar-massa", "condicionamento", "saude"],
    destaque: false,
    exemplo: true
  }
];
