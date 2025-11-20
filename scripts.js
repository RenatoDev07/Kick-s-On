/* scripts.js - produtos, filtros, busca, carrinho localStorage, navegação para product.html */
(function(){
  const PRODUCTS = [
  {
    "id": "mizuno-wave-sky-6",
    "brand": "Mizuno",
    "name": "Mizuno Wave Sky 6",
    "short": "Amortecimento responsivo; cabedal respirável; ideal para longas corridas.",
    "features": [
      "Entressola acolchoada",
      "Cabedal respirável",
      "Pisada neutra"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 899.9,
    "image": "https://images.unsplash.com/photo-1618354691540-c4f8b7f3f20e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "mizuno-prophecy-x",
    "brand": "Mizuno",
    "name": "Mizuno Wave Prophecy X",
    "short": "Placa Wave para estabilidade e resposta dinâmica.",
    "features": [
      "Placa Wave",
      "Estabilidade premium",
      "Design avançado"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1299.9,
    "image": "https://images.unsplash.com/photo-1579338559194-a162d19bf842?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "mizuno-ultima-13",
    "brand": "Mizuno",
    "name": "Mizuno Wave Ultima 13",
    "short": "Equilíbrio entre conforto e durabilidade.",
    "features": [
      "Durável",
      "Conforto diário",
      "Boa resposta"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 749.9,
    "image": "https://images.unsplash.com/photo-1600180758890-6f321ad1dc8c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-nimbus-25",
    "brand": "Asics",
    "name": "Asics Gel Nimbus 25",
    "short": "Amortecimento com PureGEL™; perfeito para longas distâncias.",
    "features": [
      "PureGEL",
      "Entressola responsiva",
      "Conforto extremo"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1099.9,
    "image": "https://images.unsplash.com/photo-1606813908918-dcba7cf7f22e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-kayano-31",
    "brand": "Asics",
    "name": "Asics Gel Kayano 31",
    "short": "Suporte e estabilidade premium para pisada pronada.",
    "features": [
      "Suporte medial",
      "Estabilidade",
      "Durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1199.9,
    "image": "https://images.unsplash.com/photo-1552346989-bd24d18a22e9?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-novablast-4",
    "brand": "Asics",
    "name": "Asics Novablast 4",
    "short": "Espuma leve e responsiva; design ágil.",
    "features": [
      "FlyteFoam",
      "Leveza",
      "Resposta rápida"
    ],
    "category": [
      "corrida",
      "masculino",
      "feminino"
    ],
    "price": 849.9,
    "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "fila-float-maxxi",
    "brand": "Fila",
    "name": "Fila Float Maxxi",
    "short": "Tecnologia Float para amortecimento e retorno de energia.",
    "features": [
      "Palmilha Float",
      "Boa resposta",
      "Conforto para treino"
    ],
    "category": [
      "academia",
      "masculino",
      "feminino"
    ],
    "price": 599.9,
    "image": "https://images.unsplash.com/photo-1575464108281-b41d9c6a95f5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "fila-kenya-racer",
    "brand": "Fila",
    "name": "Fila Kenya Racer 5",
    "short": "Leve e veloz para provas curtas.",
    "features": [
      "Leveza",
      "Ajuste seguro",
      "Boa resposta"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 499.9,
    "image": "https://images.unsplash.com/photo-1556906781-9a412961c27e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "fila-recovery-slip",
    "brand": "Fila",
    "name": "Fila Recovery Slip-On",
    "short": "Slip-on com palmilha anatômica para pós-treino.",
    "features": [
      "Slip-on",
      "Palmilha anatômica",
      "Conforto pós-treino"
    ],
    "category": [
      "lifestyle",
      "masculino",
      "feminino"
    ],
    "price": 299.9,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "on-cloudmonster-2",
    "brand": "On",
    "name": "On Cloudmonster 2",
    "short": "Propulsão e maciez com tecnologia CloudTec®.",
    "features": [
      "CloudTec",
      "Helion Foam",
      "Propulsão"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1249.9,
    "image": "https://images.unsplash.com/photo-1621462597677-ff8c9a7a7061?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "on-cloudrunner",
    "brand": "On",
    "name": "On Cloudrunner",
    "short": "Amortecimento equilibrado para treinos diários.",
    "features": [
      "Equilíbrio",
      "Durabilidade",
      "Amortecimento"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 899.9,
    "image": "https://images.unsplash.com/photo-1606814028958-65b6c6e0f6c4?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "on-cloudflow-4",
    "brand": "On",
    "name": "On Cloudflow 4",
    "short": "Leve e responsivo para provas de velocidade.",
    "features": [
      "Leveza",
      "Resposta",
      "Ajuste"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1049.9,
    "image": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "mizuno-trail-hike-pro",
    "brand": "Mizuno",
    "name": "Mizuno Trail Hike Pro",
    "short": "Sola agressiva para trilhas técnicas e proteção reforçada.",
    "features": [
      "Sola agressiva",
      "Proteção reforçada",
      "Boa tração"
    ],
    "category": [
      "trilha",
      "masculino"
    ],
    "price": 799.9,
    "image": "https://images.unsplash.com/photo-1504215680853-026ed2a45def?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-trail-scout",
    "brand": "Asics",
    "name": "Asics Trail Scout",
    "short": "Leve com tração e drenagem eficientes para trilhas rápidas.",
    "features": [
      "Tração",
      "Drenagem",
      "Leveza"
    ],
    "category": [
      "trilha",
      "masculino",
      "feminino"
    ],
    "price": 699.9,
    "image": "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "fila-cross-gym",
    "brand": "Fila",
    "name": "Fila Cross Gym",
    "short": "Estabilidade lateral e sola antiderrapante.",
    "features": [
      "Estabilidade lateral",
      "Sola antiderrapante",
      "Conforto"
    ],
    "category": [
      "academia",
      "masculino",
      "feminino"
    ],
    "price": 379.9,
    "image": "https://images.unsplash.com/photo-1519741491661-e1fbcb2f3b2a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "on-cloudstreet",
    "brand": "On",
    "name": "On Cloudstreet",
    "short": "Conforto urbano com amortecimento leve.",
    "features": [
      "Conforto urbano",
      "Amortecimento leve",
      "Estilo"
    ],
    "category": [
      "lifestyle",
      "masculino",
      "feminino"
    ],
    "price": 649.9,
    "image": "https://images.unsplash.com/photo-1542293787938-c9e299b880d6?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "mizuno-wave-rider-f",
    "brand": "Mizuno",
    "name": "Mizuno Wave Rider (F)",
    "short": "Versão feminina com ajuste anatômico.",
    "features": [
      "Ajuste feminino",
      "Amortecimento balanceado",
      "Leveza"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 699.9,
    "image": "https://images.unsplash.com/photo-1551385972-8b2c3de3fe42?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-gel-cumulus-f",
    "brand": "Asics",
    "name": "Asics Gel Cumulus (F)",
    "short": "Amortecimento confortável e transição suave.",
    "features": [
      "Amortecimento",
      "Transição suave",
      "Ajuste confortável"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 749.9,
    "image": "https://images.unsplash.com/photo-1528701800489-476f36fdf9bd?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "on-trailventure",
    "brand": "On",
    "name": "On Trailventure",
    "short": "Construção robusta e aderência para trilhas técnicas.",
    "features": [
      "Proteção",
      "Tracao",
      "Durabilidade"
    ],
    "category": [
      "trilha",
      "masculino"
    ],
    "price": 899.9,
    "image": "https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "mizuno-gym-pro",
    "brand": "Mizuno",
    "name": "Mizuno Gym Pro",
    "short": "Solado firme para levantamento e treinos intensos.",
    "features": [
      "Solado firme",
      "Suporte",
      "Respirabilidade"
    ],
    "category": [
      "academia",
      "masculino",
      "feminino"
    ],
    "price": 459.9,
    "image": "https://images.unsplash.com/photo-1552341696-3ad6b6a4c70b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "fila-urban-classic",
    "brand": "Fila",
    "name": "Fila Urban Classic",
    "short": "Design retrô com conforto moderno.",
    "features": [
      "Design retrô",
      "Conforto",
      "Versatilidade"
    ],
    "category": [
      "lifestyle",
      "masculino"
    ],
    "price": 349.9,
    "image": "https://images.unsplash.com/photo-1519741491661-e1fbcb2f3b2a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-metaracer",
    "brand": "Asics",
    "name": "Asics Metaracer",
    "short": "Placa de propulsão para provas e meias.",
    "features": [
      "Placa de propulsao",
      "Leveza",
      "Alta resposta"
    ],
    "category": [
      "corrida",
      "masculino",
      "feminino"
    ],
    "price": 999.9,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "fila-trail-storm",
    "brand": "Fila",
    "name": "Fila Trail Storm",
    "short": "Tração e proteção para trilhas leves; resistente à água.",
    "features": [
      "Resistente a agua",
      "Tração",
      "Protecao"
    ],
    "category": [
      "trilha",
      "masculino"
    ],
    "price": 429.9,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "on-cloudboom-f",
    "brand": "On",
    "name": "On Cloudboom (F)",
    "short": "Projetado para velocidade com ótima propulsão.",
    "features": [
      "Propulsao",
      "Design leve",
      "Ajuste feminino"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 1149.9,
    "image": "https://images.unsplash.com/photo-1543168256-418811576b8b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "asics-studio-trainer",
    "brand": "Asics",
    "name": "Asics Studio Trainer",
    "short": "Flexibilidade e estabilidade para aulas e treino funcional.",
    "features": [
      "Flexibilidade",
      "Estabilidade",
      "Grip"
    ],
    "category": [
      "academia",
      "masculino",
      "feminino"
    ],
    "price": 329.9,
    "image": "https://images.unsplash.com/photo-1516645270032-8f6b6e9f3b7f?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "mizuno-street-edition",
    "brand": "Mizuno",
    "name": "Mizuno Street Edition",
    "short": "Aparência urbana com sola confortável para o dia a dia.",
    "features": [
      "Conforto urbano",
      "Estilo",
      "Versatilidade"
    ],
    "category": [
      "lifestyle",
      "masculino",
      "feminino"
    ],
    "price": 549.9,
    "image": "https://images.unsplash.com/photo-1520975926759-58c56e3e0d03?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "hoka-ultrarun-100",
    "brand": "Hoka",
    "name": "Hoka UltraRun 100",
    "short": "Leveza e retorno de energia para provas rápidas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 725.5,
    "image": "./images/hoka-ultrarun-100.png"
  },
  {
    "id": "hoka-ultrarun-101",
    "brand": "Hoka",
    "name": "Hoka UltraRun 101",
    "short": "Leveza e retorno de energia para provas rápidas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1416.46,
    "image": "./images/hoka-ultrarun-101.png"
  },
  {
    "id": "reebok-speedplate-102",
    "brand": "Reebok",
    "name": "Reebok SpeedPlate 102",
    "short": "Placa de propulsão para alta performance.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1010.53,
    "image": "./images/reebok-speedplate-102.png"
  },
  {
    "id": "adidas-streetflex-103",
    "brand": "Adidas",
    "name": "Adidas StreetFlex 103",
    "short": "Conforto urbano e solado durável.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 927.11,
    "image": "./images/adidas-streetflex-103.png"
  },
  {
    "id": "under-armour-trailgrip-104",
    "brand": "Under Armour",
    "name": "Under Armour TrailGrip 104",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 955.65,
    "image": "./images/under-armour-trailgrip-104.png"
  },
  {
    "id": "brooks-ultrarun-105",
    "brand": "Brooks",
    "name": "Brooks UltraRun 105",
    "short": "Leveza e retorno de energia para provas rápidas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 820.75,
    "image": "./images/brooks-ultrarun-105.png"
  },
  {
    "id": "nike-runcore-106",
    "brand": "Nike",
    "name": "Nike RunCore 106",
    "short": "Estabilidade e bom ajuste para treinos.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1024.68,
    "image": "./images/nike-runcore-106.png"
  },
  {
    "id": "saucony-trailgrip-107",
    "brand": "Saucony",
    "name": "Saucony TrailGrip 107",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1412.3,
    "image": "./images/saucony-trailgrip-107.png"
  },
  {
    "id": "nike-speedplate-108",
    "brand": "Nike",
    "name": "Nike SpeedPlate 108",
    "short": "Placa de propulsão para alta performance.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1228.76,
    "image": "./images/nike-speedplate-108.png"
  },
  {
    "id": "saucony-trailgrip-109",
    "brand": "Saucony",
    "name": "Saucony TrailGrip 109",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1423.77,
    "image": "./images/saucony-trailgrip-109.png"
  },
  {
    "id": "under-armour-trailgrip-110",
    "brand": "Under Armour",
    "name": "Under Armour TrailGrip 110",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 1530.95,
    "image": "./images/under-armour-trailgrip-110.png"
  },
  {
    "id": "mizuno-streetflex-111",
    "brand": "Mizuno",
    "name": "Mizuno StreetFlex 111",
    "short": "Conforto urbano e solado durável.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 601.44,
    "image": "./images/mizuno-streetflex-111.png"
  },
  {
    "id": "adidas-runcore-112",
    "brand": "Adidas",
    "name": "Adidas RunCore 112",
    "short": "Estabilidade e bom ajuste para treinos.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 643.69,
    "image": "./images/adidas-runcore-112.png"
  },
  {
    "id": "reebok-ultrarun-113",
    "brand": "Reebok",
    "name": "Reebok UltraRun 113",
    "short": "Leveza e retorno de energia para provas rápidas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 734.08,
    "image": "./images/reebok-ultrarun-113.png"
  },
  {
    "id": "under-armour-runcore-114",
    "brand": "Under Armour",
    "name": "Under Armour RunCore 114",
    "short": "Estabilidade e bom ajuste para treinos.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1265.66,
    "image": "./images/under-armour-runcore-114.png"
  },
  {
    "id": "reebok-speedplate-115",
    "brand": "Reebok",
    "name": "Reebok SpeedPlate 115",
    "short": "Placa de propulsão para alta performance.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 1129.97,
    "image": "./images/reebok-speedplate-115.png"
  },
  {
    "id": "under-armour-trailgrip-116",
    "brand": "Under Armour",
    "name": "Under Armour TrailGrip 116",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1392.08,
    "image": "./images/under-armour-trailgrip-116.png"
  },
  {
    "id": "reebok-trailgrip-117",
    "brand": "Reebok",
    "name": "Reebok TrailGrip 117",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 769.74,
    "image": "./images/reebok-trailgrip-117.png"
  },
  {
    "id": "puma-ultrarun-118",
    "brand": "Puma",
    "name": "Puma UltraRun 118",
    "short": "Leveza e retorno de energia para provas rápidas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 410.36,
    "image": "./images/puma-ultrarun-118.png"
  },
  {
    "id": "puma-ultrarun-119",
    "brand": "Puma",
    "name": "Puma UltraRun 119",
    "short": "Leveza e retorno de energia para provas rápidas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1402.41,
    "image": "./images/puma-ultrarun-119.png"
  },
  {
    "id": "adidas-speedplate-120",
    "brand": "Adidas",
    "name": "Adidas SpeedPlate 120",
    "short": "Placa de propulsão para alta performance.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "feminino"
    ],
    "price": 1034.43,
    "image": "./images/adidas-speedplate-120.png"
  },
  {
    "id": "puma-runcore-121",
    "brand": "Puma",
    "name": "Puma RunCore 121",
    "short": "Estabilidade e bom ajuste para treinos.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 942.02,
    "image": "./images/puma-runcore-121.png"
  },
  {
    "id": "adidas-trailgrip-122",
    "brand": "Adidas",
    "name": "Adidas TrailGrip 122",
    "short": "Sola agressiva para trilhas técnicas.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1128.26,
    "image": "./images/adidas-trailgrip-122.png"
  },
  {
    "id": "saucony-speedplate-123",
    "brand": "Saucony",
    "name": "Saucony SpeedPlate 123",
    "short": "Placa de propulsão para alta performance.",
    "features": [
      "Amortecimento eficiente",
      "Cabedal respirável",
      "Boa durabilidade"
    ],
    "category": [
      "corrida",
      "masculino"
    ],
    "price": 1037.35,
    "image": "./images/saucony-speedplate-123.png"
  },
  {
    "id": "sportive-meias-performance-3pk",
    "brand": "Sportive",
    "name": "Sportive Meias Performance 3pk",
    "short": "Pack com 3 pares de meias esportivas respiráveis.",
    "features": [
      "Pack com 3 pares de meias esportivas respiráveis.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "acessorios"
    ],
    "price": 149.27,
    "image": "./images/sportive-meias-performance-3pk.png"
  },
  {
    "id": "sportive-palmilha-comfortgel",
    "brand": "Sportive",
    "name": "Sportive Palmilha ComfortGel",
    "short": "Palmilha anatômica com gel para maior conforto.",
    "features": [
      "Palmilha anatômica com gel para maior conforto.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "acessorios"
    ],
    "price": 69.52,
    "image": "./images/sportive-palmilha-comfortgel.png"
  },
  {
    "id": "generic-talco-antiss-ptico-100g",
    "brand": "Generic",
    "name": "Generic Talco Antisséptico 100g",
    "short": "Talco com ação antisséptica para prevenção de odores.",
    "features": [
      "Talco com ação antisséptica para prevenção de odores.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "cuidado_pessoal"
    ],
    "price": 146.84,
    "image": "./images/generic-talco-antiss-ptico-100g.png"
  },
  {
    "id": "progear-mochila-sport-25l",
    "brand": "ProGear",
    "name": "ProGear Mochila Sport 25L",
    "short": "Mochila resistente com compartimento para tênis.",
    "features": [
      "Mochila resistente com compartimento para tênis.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "equipamentos"
    ],
    "price": 189.38,
    "image": "./images/progear-mochila-sport-25l.png"
  },
  {
    "id": "fitplus-squeeze-alum-nio-750ml",
    "brand": "FitPlus",
    "name": "FitPlus Squeeze Alumínio 750ml",
    "short": "Garrafa térmica leve para hidratação.",
    "features": [
      "Garrafa térmica leve para hidratação.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "equipamentos"
    ],
    "price": 50.38,
    "image": "./images/fitplus-squeeze-alum-nio-750ml.png"
  },
  {
    "id": "generic-bolsa-t-rmica-porta-t-nis",
    "brand": "Generic",
    "name": "Generic Bolsa Térmica Porta-Tênis",
    "short": "Bolsa térmica para transporte do calçado.",
    "features": [
      "Bolsa térmica para transporte do calçado.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "equipamentos"
    ],
    "price": 88.49,
    "image": "./images/generic-bolsa-t-rmica-porta-t-nis.png"
  },
  {
    "id": "progear-cadar-o-el-stico-pro",
    "brand": "ProGear",
    "name": "ProGear Cadarço Elástico Pro",
    "short": "Cadarços elásticos para ajuste rápido e seguro.",
    "features": [
      "Cadarços elásticos para ajuste rápido e seguro.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "acessorios"
    ],
    "price": 114.22,
    "image": "./images/progear-cadar-o-el-stico-pro.png"
  },
  {
    "id": "sportive-protetor-anti-fric-o",
    "brand": "Sportive",
    "name": "Sportive Protetor Anti-Fricção",
    "short": "Stick anti-fricção para pele sensível durante corridas.",
    "features": [
      "Stick anti-fricção para pele sensível durante corridas.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "cuidado_pessoal"
    ],
    "price": 94.13,
    "image": "./images/sportive-protetor-anti-fric-o.png"
  },
  {
    "id": "generic-kit-limpeza-sapatilhas",
    "brand": "Generic",
    "name": "Generic Kit Limpeza Sapatilhas",
    "short": "Kit com escova e spray de limpeza.",
    "features": [
      "Kit com escova e spray de limpeza.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "acessorios"
    ],
    "price": 41.89,
    "image": "./images/generic-kit-limpeza-sapatilhas.png"
  },
  {
    "id": "fitplus-meias-compresivas-recovery",
    "brand": "FitPlus",
    "name": "FitPlus Meias Compresivas Recovery",
    "short": "Meias de compressão para recuperação pós-treino.",
    "features": [
      "Meias de compressão para recuperação pós-treino.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "acessorios"
    ],
    "price": 36.23,
    "image": "./images/fitplus-meias-compresivas-recovery.png"
  },
  {
    "id": "fitplus-capa-de-chuva-compacta",
    "brand": "FitPlus",
    "name": "FitPlus Capa de Chuva Compacta",
    "short": "Capa leve para proteger mochila e tênis.",
    "features": [
      "Capa leve para proteger mochila e tênis.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "equipamentos"
    ],
    "price": 63.63,
    "image": "./images/fitplus-capa-de-chuva-compacta.png"
  },
  {
    "id": "generic-sola-substitutiva-performance",
    "brand": "Generic",
    "name": "Generic Sola Substitutiva Performance",
    "short": "Sola extra para reparos rápidos.",
    "features": [
      "Sola extra para reparos rápidos.",
      "Material de qualidade",
      "Garantia de fabricação"
    ],
    "category": [
      "acessorios"
    ],
    "price": 163.25,
    "image": "./images/generic-sola-substitutiva-performance.png"
  }
];

  window.__KICKS_PRODUCTS = PRODUCTS;

  function renderProducts(container, list) {
    container.innerHTML = '';
    list.forEach(p => {
      const div = document.createElement('div');
      div.className = 'product-card';
      div.dataset.category = p.category.join(' ');
      div.dataset.brand = p.brand;
      div.dataset.price = p.price;
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}"/>
        <div class="product-info">
          <span class="badge-brand">${p.brand}</span>
          <h3>${p.name}</h3>
          <p>${p.short}</p>
          <div class="price">R$ ${p.price.toFixed(2)}</div>
          <div style="display:flex;gap:0.5rem;margin-top:0.6rem">
            <a href="product.html?id=${p.id}" class="btn">Ver detalhes</a>
            <button class="btn add-cart" data-id="${p.id}">Adicionar</button>
          </div>
        </div>
      `;
      container.appendChild(div);
    });
  }

  const ALL_FILTERS = ['all','corrida','trilha','academia','lifestyle','feminino','masculino'];

  function buildFilters(el) {
    ALL_FILTERS.forEach(f => {
      const btn = document.createElement('button');
      btn.className = 'filter-btn' + (f==='all' ? ' active' : '');
      btn.dataset.filter = f;
      btn.innerText = f.charAt(0).toUpperCase() + f.slice(1);
      el.appendChild(btn);
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = f;
        applyFilter();
      });
    });
  }

  let activeFilter = 'all';
  const productGrid = document.getElementById('productGrid');
  const searchInput = document.getElementById('search');
  const sortSelect = document.getElementById('sort');
  const filtersContainer = document.getElementById('filters');
  const noResults = document.getElementById('noResults');

  buildFilters(filtersContainer);
  renderProducts(productGrid, PRODUCTS);

  function getCart(){
    try { return JSON.parse(localStorage.getItem('kicks_cart')||'[]'); } catch(e){ return []; }
  }
  function setCart(cart){ localStorage.setItem('kicks_cart', JSON.stringify(cart)); }
  function addToCart(id, qty=1){
    const product = PRODUCTS.find(p=>p.id===id); if(!product) return;
    const cart = getCart();
    const item = cart.find(i=>i.id===id);
    if(item) item.qty += qty; else cart.push({ id, qty, name:product.name, price:product.price, image:product.image });
    setCart(cart);
  }
  function updateCartCount(){
    const cart = getCart();
    const count = cart.reduce((s,i)=>s+i.qty,0);
    document.getElementById('cartCount').innerText = count;
  }

  productGrid.addEventListener('click', (e)=>{
    if(e.target.matches('.add-cart')){
      const id = e.target.dataset.id;
      addToCart(id,1);
      updateCartCount();
      e.target.innerText = 'Adicionado';
      setTimeout(()=> e.target.innerText = 'Adicionar',1200);
    }
  });

  function applyFilter(){
    const q = (searchInput.value||'').trim().toLowerCase();
    const cards = Array.from(document.querySelectorAll('.product-card'));
    let visible = 0;
    cards.forEach(card => {
      const cats = (card.dataset.category||'').split(' ');
      const text = (card.innerText||'').toLowerCase();
      const passesFilter = activeFilter==='all' || cats.includes(activeFilter);
      const passesSearch = !q || text.includes(q);
      const show = passesFilter && passesSearch;
      card.style.display = show ? '' : 'none';
      if(show) visible++;
    });
    noResults.style.display = visible===0 ? '' : 'none';
  }

  searchInput.addEventListener('input', applyFilter);
  sortSelect.addEventListener('change', ()=>{
    const mode = sortSelect.value;
    const sorted = PRODUCTS.slice().sort((a,b)=>{
      if(mode==='price-asc') return a.price-b.price;
      if(mode==='price-desc') return b.price-a.price;
      if(mode==='name-asc') return a.name.localeCompare(b.name);
      return 0;
    });
    renderProducts(productGrid, sorted);
    applyFilter();
  });

  updateCartCount();

  window.addToCart = addToCart;
  window.updateCartCount = updateCartCount;
  window.getCart = getCart;

})();