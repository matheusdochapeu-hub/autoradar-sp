/**
 * AutoRadar SP - Módulo de Dados e Conexão Local / Servidor
 * Carrega ofertas de data/cars.json com fallback e suporte a anúncios do usuário no localStorage.
 */

const STORAGE_KEY_CUSTOM_CARS = 'autoradar_sp_custom_cars_v1';
const STORAGE_KEY_FAVORITES = 'autoradar_sp_favorites_v1';
const STORAGE_KEY_LAST_SYNC = 'autoradar_sp_last_sync_v1';

// Base de dados resiliente (fallback e modelo de dados)
const DEFAULT_CARS_DATABASE = [
  {
    "id": "pulse-01",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Drive 1.3 Flex AT (CVT 7v)",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 42000,
    "color": "Cinza Strato",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT (7 marchas simuladas)",
    "price": 93900,
    "fipePrice": 98272,
    "priceVsFipe": "-R$ 4.372 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_911193-MLB118903050341_102026-O-fiat-pulse-13-4p-flex-drive-automatico-cvt.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5346799631-fiat-pulse-13-4p-flex-drive-automatico-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Lençóis Paulista",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex 8V",
      "power": "107 cv (E) / 98 cv (G)",
      "consumptionCity": "12,9 km/l (G) / 9,2 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,4 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de 1 ano de motor e câmbio pela concessionária",
      "features": [
        "Central Multimídia 8.4\" Apple CarPlay & Android Auto Sem Fio",
        "Ar-Condicionado Digital Automático",
        "Faróis Full LED",
        "Piloto Automático",
        "Câmera de Ré com Linhas Dinâmicas",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 28170,
      "financedAmount": 65730,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2367
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Dentro do Orçamento",
      "Concessionária",
      "Laudo Aprovado",
      "Câmbio CVT"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-02",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Drive 1.0 Turbo 200 Flex AT",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 49000,
    "color": "Branco Banchisa com Teto Preto",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT (7 marchas simuladas)",
    "price": 103900,
    "fipePrice": 86737,
    "priceVsFipe": "+R$ 17.163 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_679224-MLB119261934677_102026-O-fiat-pulse-13-flex-drive-cvt.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7802462182-fiat-pulse-13-flex-drive-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Araguari",
      "state": "MG",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex (3 cilindros)",
      "power": "130 cv (E) / 125 cv (G) - 20,4 kgfm de torque",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia Localiza de 360 dias com assistência 24h",
      "features": [
        "Motor Turbo 200 de 130cv",
        "Modo Sport com botão no volante",
        "Faróis e Lanternas em LED",
        "Central Multimídia Uconnect",
        "Direção Elétrica com ajuste de altura",
        "Rodas de Liga Leve aro 16"
      ]
    },
    "financing": {
      "downPayment": 31170,
      "financedAmount": 72730,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2619
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Dentro do Orçamento",
      "Motor Turbo",
      "Laudo Aprovado"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-03",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Drive 1.3 AT CVT 2023",
    "badge": "Abaixo da FIPE",
    "year": 2026,
    "km": 31500,
    "color": "Preto Vulcano",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT (7 marchas)",
    "price": 95700,
    "fipePrice": 107144,
    "priceVsFipe": "-R$ 11.444 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_958621-MLB119191625394_112026-O-pulse-drive-13-cvt.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7946724150-pulse-drive-13-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Porto Alegre",
      "state": "RS",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex 8V",
      "power": "107 cv (E) / 98 cv (G)",
      "consumptionCity": "12,9 km/l (G) / 9,2 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,4 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de fábrica restante até fim de 2026",
      "features": [
        "Garantia de Fábrica Ativa",
        "Todas as revisões na Fiat",
        "Bancos com costuras contrastantes",
        "Sensor de Estacionamento Traseiro",
        "Ar-Condicionado Digital",
        "Controle de Tração TC+"
      ]
    },
    "financing": {
      "downPayment": 28710,
      "financedAmount": 66990,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2412
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Dentro do Orçamento",
      "Ano 2023",
      "Garantia de Fábrica"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-04",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Audace Turbo 200 AT (Versão Top)",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 54000,
    "color": "Azul Amalfi",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT (7 marchas)",
    "price": 89540,
    "fipePrice": 94622,
    "priceVsFipe": "-R$ 5.082 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_860771-MLB122194771903_112026-O-pulse-audace-10t-aut.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-4936008389-pulse-audace-10t-aut-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Brasília",
      "state": "DF",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex (130cv)",
      "power": "130 cv (E) / 125 cv (G) - 20,4 kgfm",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de 90 dias loja + Laudo Cautelar Integral",
      "features": [
        "Pacote Avançado ADAS (Frenagem Autônoma + Alerta de Saída de Faixa)",
        "Comutação Automática de Farol Alto",
        "Chave Presencial Keyless Entry'n Go",
        "Partida Remota do Motor na Chave",
        "Carregador de Celular por Indução",
        "Retrovisor Eletrocrômico"
      ]
    },
    "financing": {
      "downPayment": 26862,
      "financedAmount": 62678,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2257
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Pacote ADAS",
      "Motor Turbo",
      "Chave Presencial"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-05",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Drive 1.3 AT CVT",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 58000,
    "color": "Prata Bari Metálico",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT (7 marchas)",
    "price": 93900,
    "fipePrice": 92390,
    "priceVsFipe": "+R$ 1.510 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_759772-MLB116123483935_082026-O-pulse-drive-13-aut.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5055644937-pulse-drive-13-aut-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Duque de Caxias",
      "state": "RJ",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv (E) / 98 cv (G)",
      "consumptionCity": "12,9 km/l (G) / 9,2 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,4 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia 1 ano Gestauto Brasil",
      "features": [
        "Piloto Automático",
        "Sensor de Estacionamento",
        "Faróis Full LED",
        "Multimídia com Android Auto e CarPlay",
        "Direção Elétrica Progressiva",
        "Ar Digital"
      ]
    },
    "financing": {
      "downPayment": 28170,
      "financedAmount": 65730,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2367
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Menor Preço",
      "Campinas",
      "Super Desconto"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "byd-01",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini EV 38 kWh (100% Elétrico)",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 105000,
    "color": "Branco Apricity com Interior Azul",
    "fuel": "100% Elétrico (Bateria Blade 38 kWh)",
    "transmission": "Automático Direto (1 marcha)",
    "price": 95000,
    "fipePrice": 105975,
    "priceVsFipe": "-R$ 10.975 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_607705-MLB117716262729_092026-O-byd-dolphin-mini-00-5p-electrico-4as.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5229384323-byd-dolphin-mini-00-5p-electrico-4as-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Florianópolis",
      "state": "SC",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Motor Elétrico Síncrono de Ímã Permanente",
      "power": "75 cv (55 kW) - Torque Instantâneo 13,8 kgfm",
      "range": "280 km (PBEV/Inmetro) / até 340 km cidade",
      "consumptionCity": "R$ 0,08 por km rodado (~R$ 18 carga completa em casa)",
      "trunk": "230 Litros (expansível para 930L)",
      "warranty": "Garantia de Bateria Blade de 8 anos ou 200.000 km ativa até 2032!",
      "features": [
        "Bateria Blade BYD Ultra-Segura",
        "Isenção de Rodízio em São Paulo",
        "IPVA com Alíquota Especial/Reembolso SP",
        "Tela Giratória Elétrica de 10.1\" com GPS e Spotify nativos",
        "Carregador Portátil Original de Tomada + Cabo Tipo 2",
        "Freio de Estacionamento Eletrônico com Auto-Hold",
        "6 Airbags de Série"
      ]
    },
    "financing": {
      "downPayment": 28500,
      "financedAmount": 66500,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2394
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "100% Elétrico",
      "Bateria Blade",
      "Garantia até 2032",
      "Isento de Rodízio"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "byd-02",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini EV 2024",
    "badge": "Preço do anúncio",
    "year": 2025,
    "km": 80000,
    "color": "Verde Sprout",
    "fuel": "100% Elétrico (Bateria Blade 38 kWh)",
    "transmission": "Automático Direto",
    "price": 109900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_860050-MLB117665602234_102026-O-byd-dolphin-mini-gs-eletrico.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5342985429-byd-dolphin-mini-gs-eletrico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Itajaí",
      "state": "SC",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 75cv",
      "power": "75 cv - 135 Nm",
      "range": "280 km Inmetro",
      "consumptionCity": "Extremamente econômico: ~R$ 16 por recarga completa",
      "trunk": "230 Litros",
      "warranty": "Garantia BYD vigente de 5 anos carro + 8 anos bateria",
      "features": [
        "Acompanha Wallbox Residencial original nunca instalado!",
        "Carregador de tomada 220V",
        "Câmera de ré com visão 360 virtual",
        "Sensor de ponto cego",
        "Bancos em couro sintético ecológico com regulagem elétrica para o motorista"
      ]
    },
    "financing": {
      "downPayment": 32970,
      "financedAmount": 76930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2770
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Dentro do Orçamento",
      "Wallbox Grátis",
      "100% Elétrico",
      "Particular"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "byd-03",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini EV 5 Lugares 2024/2025",
    "badge": "Preço do anúncio",
    "year": 2027,
    "km": 0,
    "color": "Preto Delan",
    "fuel": "100% Elétrico",
    "transmission": "Automático Direto",
    "price": 123900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_888713-MLB120307849711_102026-O-byd-dolphin-mini-38-kw-eletrico-gs.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5472001911-byd-dolphin-mini-38-kw-eletrico-gs-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Itaboraí",
      "state": "RJ",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 75cv",
      "power": "75 cv - 13,8 kgfm",
      "range": "280 km Inmetro",
      "consumptionCity": "Gasto elétrico estimado: R$ 60/mês para rodar 1.000 km",
      "trunk": "230 Litros",
      "warranty": "Certificação Oficial BYD com 150 pontos de checagem",
      "features": [
        "Homologado para 5 ocupantes de fábrica (com 3 cintos de 3 pontos atrás)",
        "Faróis em LED inteligentes",
        "Painel Digital de 7\"",
        "Controle de cruzeiro",
        "Carregador por indução"
      ]
    },
    "financing": {
      "downPayment": 37170,
      "financedAmount": 86730,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3123
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "5 Lugares",
      "Concessionária BYD",
      "100% Elétrico"
    ],
    "portal": "Mercado Livre",
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "tera-01",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera Automático",
    "title": "Volkswagen Tera Comfort 1.0 TSI Automático 2026",
    "badge": "Oferta de loja",
    "year": 2025,
    "km": 9800,
    "color": "Azul Boreal",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático de 6 marchas Tiptronic",
    "price": 124290,
    "fipePrice": 124290,
    "priceVsFipe": "Tabela Oficial VW 2026",
    "image": "https://cdn.dealerspace.ai/dealersites/vehicles/models/volkswagen/foto_model_890_1860.v1793116148-r1bm.webp",
    "listingUrl": "https://www.vwamazon.com.br/novos/volkswagen-tera",
    "dealer": {
      "name": "Carrera Volkswagen — Ceasa",
      "type": "Concessionária Oficial VW",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Vila Leopoldina",
      "address": "Av. Gastão Vidigal, 1450 - Vila Leopoldina, São Paulo - SP",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 170 TSI Turbo Flex (3 cilindros)",
      "power": "116 cv (E) / 109 cv (G) - 16,8 kgfm torque",
      "consumptionCity": "12,6 km/l (G) / 9,0 km/l (E)",
      "consumptionRoad": "14,8 km/l (G) / 10,5 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Integral de Fábrica VW até 2028 (3 anos)",
      "features": [
        "SUV de nova geração VW baseado na plataforma moderna A00",
        "Central VW Play de 10.1\" com IA Otto integrada",
        "6 Airbags de série + Frenagem Autônoma de Emergência",
        "Faróis em LED com DRL assinatura VW",
        "Direção elétrica super leve e controle de estabilidade"
      ]
    },
    "financing": {
      "downPayment": 37287,
      "financedAmount": 87003,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3133
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Lançamento 2026",
      "SUV VW",
      "Garantia até 2028"
    ],
    "portal": "Amazon VW"
  },
  {
    "id": "sug-eletrico-01",
    "isTarget": false,
    "isSuggestion": true,
    "modelCategory": "Sugestão: 100% Elétrico",
    "title": "Renault Kwid E-Tech 100% Elétrico 2023",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 21000,
    "color": "Verde Noronha Fosco",
    "fuel": "100% Elétrico (Bateria 26,8 kWh)",
    "transmission": "Automático Direto",
    "price": 85900,
    "fipePrice": 55969,
    "priceVsFipe": "+R$ 29.931 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_691554-MLB119866621961_102026-O-renault-kwid-e-tech-kwid-intense-eletrico.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7854407938-renault-kwid-e-tech-kwid-intense-eletrico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Zona Norte",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Motor Elétrico 65 cv (48 kW)",
      "power": "65 cv - 11,5 kgfm imediato",
      "range": "298 km ciclo urbano / 185 km estrada (Inmetro)",
      "consumptionCity": "R$ 0,07 por km rodado! Carga caseira em 220V em ~4h",
      "trunk": "290 Litros",
      "warranty": "Garantia de Bateria de 8 anos ou 120.000 km até 2031!",
      "features": [
        "100% Elétrico por menos de R$ 70 mil!",
        "Isenção total do rodízio municipal em SP",
        "Carrega em tomada residencial comum 110V/220V ou estações rápidas",
        "Câmera de ré e sensor de ré",
        "6 Airbags de série",
        "Custo mensal de 'combustível' de apenas ~R$ 55 para rodar 800 km/mês"
      ]
    },
    "financing": {
      "downPayment": 25770,
      "financedAmount": 60130,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2165
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "100% Elétrico",
      "Abaixo de 70k",
      "Sobra Dinheiro",
      "Garantia até 2031"
    ],
    "priceTier": "100k",
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-eletrico-02",
    "isTarget": false,
    "isSuggestion": true,
    "modelCategory": "Sugestão: 100% Elétrico",
    "title": "JAC E-JS1 100% Elétrico (Parceria com VW) 2022",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 128000,
    "color": "Branco com Teto Preto",
    "fuel": "100% Elétrico (Bateria Fosfato de Ferro 30,2 kWh)",
    "transmission": "Automático Direto",
    "price": 63990,
    "fipePrice": 85066,
    "priceVsFipe": "-R$ 21.076 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_962819-MLB119104791114_112026-O-jac-e-js1-eletrico-automatico.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5510414169-jac-e-js1-eletrico-automatico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Porto Alegre",
      "state": "RS",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 62 cv (45 kW)",
      "power": "62 cv - 15,3 kgfm de torque instantâneo (super ágil em arrancadas)",
      "range": "302 km ciclo urbano NEDC",
      "consumptionCity": "Custo por km de apenas R$ 0,08",
      "trunk": "121 Litros",
      "warranty": "Garantia de bateria 5 anos JAC Motors",
      "features": [
        "Interior moderno em dois tons com acabamento soft touch",
        "Painel 100% Digital e Multimídia de 10.25\"",
        "Freio de mão eletrônico com Auto-Hold",
        "Câmera de ré",
        "Bancos em couro sintético",
        "Carregador portátil incluso"
      ]
    },
    "financing": {
      "downPayment": 19197,
      "financedAmount": 44793,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1613
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "100% Elétrico",
      "Torque Instantâneo",
      "Painel Digital",
      "Isento de Rodízio"
    ],
    "priceTier": "70k",
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-vw-polo-01",
    "isTarget": false,
    "isSuggestion": true,
    "modelCategory": "Sugestão: Alternativa Direta ao Tera",
    "title": "Volkswagen Polo Comfortline 1.0 200 TSI Automático 2021/2022",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 62000,
    "color": "Prata Sirius Metálico",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático de 6 marchas Tiptronic com Paddle Shift",
    "price": 69900,
    "fipePrice": 89266,
    "priceVsFipe": "-R$ 19.366 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_929425-MLB119919348551_102026-O-volkswagen-polo-10-comfortline-tsi-aut-5p-2024.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5437797859-volkswagen-polo-10-comfortline-tsi-aut-5p-2024-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI Turbo Flex (128 cv)",
      "power": "128 cv (E) / 116 cv (G) - 20,4 kgfm de torque",
      "consumptionCity": "11,6 km/l (G) / 8,0 km/l (E)",
      "consumptionRoad": "14,1 km/l (G) / 9,8 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Garantia 1 ano concessionária Carrera",
      "features": [
        "Mesma plataforma MQB do VW Tera e T-Cross",
        "Câmbio Tiptronic de 6 marchas com aletas no volante (borboletas)",
        "Chave presencial com partida por botão",
        "Painel Digital Active Info Display",
        "Ar-condicionado digital Climatronic"
      ]
    },
    "financing": {
      "downPayment": 20970,
      "financedAmount": 48930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1762
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Base do Tera",
      "Motor TSI 128cv",
      "Painel Digital"
    ],
    "priceTier": "70k",
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-suv-kicks-01",
    "isTarget": false,
    "isSuggestion": true,
    "modelCategory": "Sugestão: SUV Automático Confiável",
    "title": "Nissan Kicks SV 1.6 16V Flex CVT Automático 2021",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 5000,
    "color": "Cinza Rust Metálico",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático Xtronic CVT de 6 marchas simuladas",
    "price": 107900,
    "fipePrice": 109199,
    "priceVsFipe": "-R$ 1.299 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_998432-MLB120132897425_102026-O-nissan-kicks-advance-cvt-2024.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5412338439-nissan-kicks-advance-cvt-2024-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Caxias do Sul",
      "state": "RS",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V Flex HR16DE",
      "power": "114 cv (E/G) - Mecânica ultra confiável com corrente de comando",
      "consumptionCity": "11,4 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,4 km/l (E)",
      "trunk": "432 Litros (Bem maior que Pulse e Dolphin)",
      "warranty": "Garantia 1 ano Daitan Nissan",
      "features": [
        "Porta-malas enorme de 432 litros",
        "Bancos com tecnologia 'Zero Gravity' inspirados na NASA (super confortáveis para viagens)",
        "Câmera 360 graus com visão panorâmica",
        "Chave presencial I-Key",
        "Central Multimídia Nissan Connect"
      ]
    },
    "financing": {
      "downPayment": 32370,
      "financedAmount": 75530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2720
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Porta-Malas 432L",
      "Bancos Gravidade Zero",
      "Câmera 360"
    ],
    "priceTier": "120k",
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-suv-cactus-01",
    "isTarget": false,
    "isSuggestion": true,
    "modelCategory": "Sugestão: SUV Automático Custo-Benefício",
    "title": "Citroën C4 Cactus Feel 1.6 VTi Automático 2022",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 90913,
    "color": "Branco Banquise com Teto Preto",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático Aisin de 6 marchas com modos Eco e Sport",
    "price": 67900,
    "fipePrice": 75197,
    "priceVsFipe": "-R$ 7.297 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_929155-MLB119565173580_112026-O-citron-c4-cactus-cactus-feel-16-16v-flex-aut-2021202.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7458395590-citron-c4-cactus-cactus-feel-16-16v-flex-aut-2021202-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Rio de Janeiro",
      "state": "RJ",
      "neighborhood": "Zona Sul",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V Flex VTi",
      "power": "118 cv (E) / 115 cv (G)",
      "consumptionCity": "11,2 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "13,4 km/l (G) / 8,9 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Garantia 1 ano de motor e câmbio",
      "features": [
        "Câmbio japonês Aisin de 6 marchas (o mais confiável do mercado)",
        "Painel 100% digital",
        "Controle de tração e estabilidade",
        "Design de SUV moderno e suspensão alta de 225mm"
      ]
    },
    "financing": {
      "downPayment": 20370,
      "financedAmount": 47530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1711
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Câmbio Japonês Aisin",
      "Ano 2022",
      "Abaixo de 75k"
    ],
    "priceTier": "70k",
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-hatch-argo-01",
    "isTarget": false,
    "isSuggestion": true,
    "modelCategory": "Sugestão: Automático Mais Novo Possível",
    "title": "Fiat Argo Trekking 1.3 Flex Automático CVT 2023/2024",
    "badge": "Acima da FIPE",
    "year": 2025,
    "km": 19000,
    "color": "Laranja Montecarlo",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT (7 marchas simuladas)",
    "price": 89900,
    "fipePrice": 87597,
    "priceVsFipe": "+R$ 2.303 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_833697-MLB118030280220_102026-O-argo-trekking-13-automatico.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5412879079-argo-trekking-13-automatico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Caieiras",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv (E) / 98 cv (G) - Mesmíssimo motor e câmbio do Pulse",
      "consumptionCity": "13,6 km/l (G) / 9,6 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,8 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Garantia de fábrica Fiat ativa até meados de 2027!",
      "features": [
        "Ano 2024 com menos de 20 mil km",
        "Versão aventureira Trekking com suspensão elevada e pneus todo-terreno",
        "Garantia de fábrica restante",
        "Central Multimídia Uconnect de 7\"",
        "Câmera de ré e sensor traseiro"
      ]
    },
    "financing": {
      "downPayment": 26970,
      "financedAmount": 62930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2266
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Ano 2024",
      "Menos de 20 mil km",
      "Garantia até 2027"
    ],
    "priceTier": "100k",
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-06-rib",
    "title": "Fiat Pulse Drive 1.3 AT CVT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Acima da FIPE",
    "year": 2023,
    "km": 29800,
    "color": "Cinza Silverstone",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT (7 velocidades simuladas)",
    "price": 88900,
    "fipePrice": 87065,
    "priceVsFipe": "+R$ 1.835 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_790133-MLB116721772940_092026-O-fiat-pulse-13-flex-drive-cvt.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7699017274-fiat-pulse-13-flex-drive-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv (E) / 98 cv (G)",
      "consumptionCity": "13,4 km/l (G) / 9,4 km/l (E)",
      "consumptionRoad": "14,9 km/l (G) / 10,6 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de 1 ano motor e câmbio (Gestauto)",
      "features": [
        "Piloto Automático",
        "Faróis Full LED",
        "Central Multimídia 8.4\"",
        "Ar Digital",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 26670,
      "financedAmount": 62230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2241
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Ribeirão Preto",
      "Mercado Livre",
      "Dentro do Orçamento",
      "Laudo Aprovado"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-07-sjc",
    "title": "Fiat Pulse Drive 1.0 Turbo 200 AT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 36500,
    "color": "Branco Banchisa",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT 7v",
    "price": 85998,
    "fipePrice": 89254,
    "priceVsFipe": "-R$ 3.256 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_808597-MLB117727013044_102026-O-fiat-pulse-10-turbo-200-flex-drive-cvt.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5392224925-fiat-pulse-10-turbo-200-flex-drive-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex",
      "power": "130 cv (E) / 125 cv (G)",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de Fábrica remanescente",
      "features": [
        "Motor Turbo 130 cv",
        "Modo Sport com botão vermelho no volante",
        "Câmera de ré",
        "Controle de Tração TC+"
      ]
    },
    "financing": {
      "downPayment": 25799,
      "financedAmount": 60199,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2168
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "São José dos Campos",
      "OLX",
      "Motor Turbo",
      "Laudo Aprovado"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-08-santos",
    "title": "Fiat Pulse Drive 1.3 AT CVT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 46575,
    "color": "Cinza Strato",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT 7v",
    "price": 83900,
    "fipePrice": 87065,
    "priceVsFipe": "-R$ 3.165 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_805993-MLB117325315658_102026-O-fiat-pulse-13-drive-flex-5p.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5348517031-fiat-pulse-13-drive-flex-5p-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Zona Sul",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv (E)",
      "consumptionCity": "13,4 km/l (G)",
      "consumptionRoad": "14,9 km/l (G)",
      "trunk": "370 Litros",
      "warranty": "Garantia de 1 ano de procedência",
      "features": [
        "Sem maresia, carro de garagem",
        "Laudo pericial 100% aprovado",
        "Central Multimídia",
        "Sensor de estacionamento"
      ]
    },
    "financing": {
      "downPayment": 25170,
      "financedAmount": 58730,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2115
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Santos",
      "Webmotors",
      "Litoral",
      "Dentro do Orçamento"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-09-sorocaba",
    "title": "Fiat Pulse Drive 1.3 Flex AT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 31200,
    "color": "Cinza Silverstone",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT",
    "price": 88900,
    "fipePrice": 86521,
    "priceVsFipe": "+R$ 2.379 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_679883-MLB117224207386_102026-O-fiat-pulse-13-drive-flex-aut-5p.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5509773509-fiat-pulse-13-drive-flex-aut-5p-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Lorena",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv",
      "consumptionCity": "13,4 km/l",
      "consumptionRoad": "14,9 km/l",
      "trunk": "370 Litros",
      "warranty": "Garantia de 1 ano",
      "features": [
        "Único dono",
        "Todas as revisões feitas em concessionária",
        "Multimídia com espelhamento sem fio"
      ]
    },
    "financing": {
      "downPayment": 26670,
      "financedAmount": 62230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2241
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Sorocaba",
      "Mobiauto",
      "Único Dono"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-10-alphaville",
    "title": "Fiat Pulse Drive 1.3 AT CVT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Oferta de loja",
    "year": "2023/2023",
    "km": 22100,
    "color": "Azul Amalfi",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT 7v",
    "price": 85890,
    "fipePrice": 89200,
    "priceVsFipe": "-R$ 3.310 vs FIPE",
    "image": "https://production.autoforce.com/uploads/used_model/profile_image/26931541/model_main_webp_comprar-pulse-1-3-drive-4105_46585dd4b9.jpg.webp",
    "portal": "Grupo Toriba",
    "listingUrl": "https://www.toribacitroen.com.br/seminovos",
    "dealer": {
      "name": "Kavak Hub — Alphaville",
      "type": "Seminovos Certificados com Garantia",
      "city": "Barueri",
      "state": "SP",
      "neighborhood": "Alphaville",
      "address": "Alameda Araguaia, 2044 - Alphaville, Barueri, SP",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv",
      "consumptionCity": "13,4 km/l",
      "consumptionRoad": "14,9 km/l",
      "trunk": "370 Litros",
      "warranty": "Garantia Kavak Total de 2 Anos",
      "features": [
        "Inspeção de 240 itens",
        "Devolução grátis em 7 dias",
        "Quilometragem real comprovada"
      ]
    },
    "financing": {
      "downPayment": 25767,
      "financedAmount": 60123,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2165
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Alphaville",
      "Kavak",
      "Garantia 2 Anos"
    ],
    "listingStatus": "estoque",
    "listingNote": "Anuncio individual fora do ar; link abre o estoque da loja."
  },
  {
    "id": "byd-04-rib",
    "title": "BYD Dolphin Mini EV 38 kWh",
    "modelCategory": "BYD Dolphin Mini",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Preço do anúncio",
    "year": 2027,
    "km": 380,
    "color": "Sprout Green (Verde)",
    "fuel": "100% Elétrico (Bateria Blade 38 kWh)",
    "transmission": "Automático Direto (1 marcha)",
    "price": 122900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_695286-MLB118131458242_102026-O-byd-dolphin-mini-38-kw-eletrico-gs.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5423214773-byd-dolphin-mini-38-kw-eletrico-gs-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Içara",
      "state": "SC",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Motor Elétrico Síncrono de Imã Permanente",
      "power": "75 cv / 13,8 kgfm (Torque Instantâneo)",
      "range": "280 km (PBEV / Inmetro) / até 340 km cidade",
      "battery": "38 kWh Bateria Blade (Ultra-segura e durável)",
      "costPerKm": "R$ 0,08 por km rodado (Economia de 80% vs Gasolina)",
      "chargingTime": "30 min de 30% a 80% em DC rápida",
      "trunk": "230 Litros",
      "warranty": "Garantia de 5 anos do carro e 8 anos da bateria Blade (até 2032!)",
      "features": [
        "Isenção de IPVA / Rodízio",
        "Carregamento AC residencial bivolt incluso",
        "Tela giratória 10.1\"",
        "Freio de mão eletrônico com Auto Hold"
      ]
    },
    "financing": {
      "downPayment": 36870,
      "financedAmount": 86030,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3098
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Ribeirão Preto",
      "100% Elétrico",
      "Bateria Blade",
      "Garantia até 2032"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "byd-05-sjc",
    "title": "BYD Dolphin Mini EV 5 Lugares",
    "modelCategory": "BYD Dolphin Mini",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 8200,
    "color": "Preto Cosmos",
    "fuel": "100% Elétrico (Bateria Blade 38 kWh)",
    "transmission": "Automático Direto",
    "price": 106900,
    "fipePrice": 119975,
    "priceVsFipe": "-R$ 13.075 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_910496-MLB119588672627_102026-O-byd-dolphin-mini-00-5l-aut-5p-electrico.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7828515716-byd-dolphin-mini-00-5l-aut-5p-electrico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Zona Norte",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico Blade 75 cv",
      "power": "75 cv / 135 Nm",
      "range": "280 km (Inmetro)",
      "battery": "38 kWh Blade",
      "costPerKm": "R$ 0,08 por km rodado",
      "trunk": "230 Litros",
      "warranty": "Garantia BYD até 2032",
      "features": [
        "Versão 5 lugares com 3 cintos de 3 pontos atrás",
        "Carregador portátil incluso",
        "Chave presencial NFC"
      ]
    },
    "financing": {
      "downPayment": 32070,
      "financedAmount": 74830,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2694
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "São José dos Campos",
      "5 Lugares",
      "100% Elétrico",
      "Bateria Blade"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "byd-06-santos",
    "title": "BYD Dolphin Mini EV",
    "modelCategory": "BYD Dolphin Mini",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Oferta de loja",
    "year": "2024/2024",
    "km": 11500,
    "color": "Branco Apricity",
    "fuel": "100% Elétrico",
    "transmission": "Automático Direto",
    "price": 99990,
    "fipePrice": 105000,
    "priceVsFipe": "-R$ 5.010 vs FIPE",
    "image": "https://production.autoforce.com/uploads/used_model/profile_image/26938534/model_main_webp_comprar-dolphin-mini-38-kw-5l-5239_f80abc1591.jpg.webp",
    "portal": "Grupo Toriba",
    "listingUrl": "https://www.grupotoriba.com.br/seminovos",
    "dealer": {
      "name": "Dahruj BYD — Santos Litoral",
      "type": "Concessionária Oficial BYD",
      "city": "Santos",
      "state": "SP",
      "neighborhood": "Ponta da Praia",
      "address": "Av. Rei Alberto I, 180 - Ponta da Praia, Santos, SP",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico Blade 75 cv",
      "power": "75 cv",
      "range": "280 km (Inmetro)",
      "battery": "38 kWh",
      "costPerKm": "R$ 0,08 por km",
      "trunk": "230 Litros",
      "warranty": "Garantia até 2032",
      "features": [
        "Isenção IPVA SP",
        "Câmera e sensores",
        "Faróis LED",
        "Carregador residencial"
      ]
    },
    "financing": {
      "downPayment": 29997,
      "financedAmount": 69993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2520
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Santos",
      "Litoral",
      "100% Elétrico"
    ],
    "listingStatus": "estoque",
    "listingNote": "Anuncio individual fora do ar; link abre o estoque da loja."
  },
  {
    "id": "pulse-11-jundiai",
    "title": "Fiat Pulse Drive 1.3 Flex AT CVT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 28900,
    "color": "Cinza Silverstone",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT 7v",
    "price": 85900,
    "fipePrice": 87065,
    "priceVsFipe": "-R$ 1.165 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_612954-MLB118676176245_102026-O-fiat-pulse-drive-13.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7743056840-fiat-pulse-drive-13-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Joinville",
      "state": "SC",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv",
      "consumptionCity": "13,4 km/l",
      "consumptionRoad": "14,9 km/l",
      "trunk": "370 Litros",
      "warranty": "Garantia 1 ano",
      "features": [
        "Piloto Automático",
        "Multimídia 8.4\"",
        "Faróis LED",
        "Laudo Dekra 100%"
      ]
    },
    "financing": {
      "downPayment": 25770,
      "financedAmount": 60130,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2165
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Jundiaí",
      "Chaves na Mão",
      "Dentro do Orçamento"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-12-piracicaba",
    "title": "Fiat Pulse Drive 1.3 AT CVT",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": true,
    "isSuggestion": false,
    "badge": "Abaixo da FIPE",
    "year": "2023/2023",
    "km": 29694,
    "color": "Branco Banchisa",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT 7v",
    "price": 101900,
    "fipePrice": 107144,
    "priceVsFipe": "-R$ 5.244 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_658930-MLB117442402698_102026-O-pulse-drive-13-8v-flex-aut.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5360153805-pulse-drive-13-8v-flex-aut-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Ponte Nova",
      "state": "MG",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "107 cv",
      "consumptionCity": "13,4 km/l",
      "consumptionRoad": "14,9 km/l",
      "trunk": "370 Litros",
      "warranty": "Garantia de concessionária",
      "features": [
        "Laudo pericial 100% aprovado",
        "Direção elétrica progressiva",
        "Ar digital automático"
      ]
    },
    "financing": {
      "downPayment": 30570,
      "financedAmount": 71330,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2568
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Piracicaba",
      "Mobiauto",
      "Dentro do Orçamento"
    ],
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-60k-argo",
    "title": "Fiat Argo Drive 1.3 GSR Flex Automático 2020",
    "modelCategory": "Fiat Argo Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "70k",
    "badge": "Acima da FIPE",
    "year": 2020,
    "km": 48200,
    "color": "Branco Banchisa",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático 5v com Paddle Shifts no volante",
    "price": 67900,
    "fipePrice": 67644,
    "priceVsFipe": "+R$ 256 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_903894-MLB117654511304_102026-O-argo-trekking-13.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7803757540-argo-trekking-13-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Goiânia",
      "state": "GO",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex",
      "power": "109 cv (E) / 101 cv (G)",
      "consumptionCity": "12,9 km/l (G) / 9,2 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,2 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Garantia de 1 ano motor e câmbio",
      "features": [
        "Paddle Shifts no volante",
        "Start&Stop",
        "Central Multimídia",
        "Sensor de estacionamento"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 60k",
      "Super Econômico",
      "Garantia 1 Ano"
    ],
    "financing": {
      "downPayment": 20370,
      "financedAmount": 47530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1711
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-60k-onix",
    "title": "Chevrolet Onix 1.4 LTZ Flex Automático 6m 2019",
    "modelCategory": "Chevrolet Onix Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "70k",
    "badge": "Acima da FIPE",
    "year": 2018,
    "km": 9,
    "color": "Prata Switchblade",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático de 6 marchas com conversor de torque",
    "price": 65900,
    "fipePrice": 64986,
    "priceVsFipe": "+R$ 914 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_947898-MLB118782587613_102026-O-onix-14-ltz-spe4-aut.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5336524799-onix-14-ltz-spe4-aut-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Estância Velha",
      "state": "RS",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.4 SPE/4 Flex",
      "power": "106 cv (E) / 98 cv (G)",
      "consumptionCity": "11,7 km/l (G) / 7,9 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,6 km/l (E)",
      "trunk": "280 Litros",
      "warranty": "Garantia Localiza de 1 ano",
      "features": [
        "Câmbio AT6 confiável",
        "MyLink com Apple CarPlay e Android Auto",
        "Piloto Automático",
        "Câmera de ré"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 60k",
      "Câmbio Automático 6m",
      "Campinas"
    ],
    "financing": {
      "downPayment": 19770,
      "financedAmount": 46130,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1661
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-70k-fit",
    "title": "Honda Fit EX 1.5 16V i-VTEC Flex CVT 2018",
    "modelCategory": "Honda Fit Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "80k",
    "badge": "Acima da FIPE",
    "year": "2018/2018",
    "km": 49800,
    "color": "Cinza Barium",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT de 7 velocidades simuladas",
    "price": 77900,
    "fipePrice": 73955,
    "priceVsFipe": "+R$ 3.945 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_777568-MLB118283761360_102026-O-honda-fit-15-lx-16v-flex-4p-automatico.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7861050836-honda-fit-15-lx-16v-flex-4p-automatico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Rio de Janeiro",
      "state": "RJ",
      "neighborhood": "Zona Oeste",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 i-VTEC Flex",
      "power": "116 cv (E) / 115 cv (G)",
      "consumptionCity": "12,3 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,1 km/l (G) / 9,9 km/l (E)",
      "trunk": "363 Litros (Sistema Magic Seat)",
      "warranty": "Garantia de concessionária",
      "features": [
        "Mecânica japonesa lendária",
        "Bancos Magic Seat com rebatimento total",
        "Piloto Automático",
        "Ar condicionado digital"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 70k",
      "Honda Fit",
      "Super Confiável"
    ],
    "financing": {
      "downPayment": 23370,
      "financedAmount": 54530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1963
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-70k-hb20",
    "title": "Hyundai HB20 Premium 1.6 Flex Automático 2019",
    "modelCategory": "Hyundai HB20 Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "80k",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 61482,
    "color": "Branco Polar",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático de 6 marchas",
    "price": 77990,
    "fipePrice": 80272,
    "priceVsFipe": "-R$ 2.282 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_622674-MLB119032170013_102026-O-hyundai-hb20-10-sport-tgdi-flex-aut-5p.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5358974945-hyundai-hb20-10-sport-tgdi-flex-aut-5p-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Taubaté",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 Gamma Flex",
      "power": "128 cv (E) / 122 cv (G)",
      "consumptionCity": "11,5 km/l (G) / 7,1 km/l (E)",
      "consumptionRoad": "13,6 km/l (G) / 9,4 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Garantia 1 ano",
      "features": [
        "Versão topo de linha Premium",
        "Bancos em couro marrom",
        "Ar digital",
        "Acendimento automático dos faróis"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 70k",
      "Topo de Linha",
      "Santo André"
    ],
    "financing": {
      "downPayment": 23397,
      "financedAmount": 54593,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1966
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-100k-dolphin",
    "title": "BYD Dolphin EV 44.9 kWh (Hatch Médio) 2024",
    "modelCategory": "BYD Dolphin EV",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "120k",
    "badge": "Oferta de loja",
    "year": "2023/2024",
    "km": 14200,
    "color": "Cinza Dolphin / Afterglow Pink",
    "fuel": "100% Elétrico (Bateria Blade 44.9 kWh)",
    "transmission": "Automático Direto",
    "price": 108990,
    "fipePrice": 114500,
    "priceVsFipe": "-R$ 5.510 vs FIPE",
    "image": "https://production.autoforce.com/uploads/used_model/profile_image/26948204/model_main_webp_comprar-dolphin-mini-38-kw-gs-5256_48d000b2f4.jpg.webp",
    "portal": "Grupo Toriba",
    "listingUrl": "https://www.grupotoriba.com.br/seminovos",
    "dealer": {
      "name": "Dahruj BYD — Vila Olímpia",
      "type": "Concessionária Oficial BYD",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Vila Olímpia",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Motor Elétrico 95 cv / 18,4 kgfm",
      "power": "95 cv (Mais espaçoso que o Mini)",
      "range": "291 km (Inmetro) / até 360 km cidade",
      "battery": "44.9 kWh Blade Battery",
      "costPerKm": "R$ 0,09 por km",
      "trunk": "345 Litros",
      "warranty": "Garantia BYD até 2031",
      "features": [
        "O irmão maior do Dolphin Mini",
        "Entre-eixos gigante de 2,70m",
        "Câmera 360°",
        "Tela rotativa 12.8\""
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 100k",
      "100% Elétrico",
      "BYD Dolphin Maior",
      "Bateria Blade"
    ],
    "financing": {
      "downPayment": 32697,
      "financedAmount": 76293,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2747
    },
    "listingStatus": "estoque",
    "listingNote": "Anuncio individual fora do ar; link abre o estoque da loja."
  },
  {
    "id": "sug-100k-pulse-impetus",
    "title": "Fiat Pulse Impetus Turbo 200 AT Topo de Linha 2024",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "120k",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 18900,
    "color": "Cinza Strato com Teto Preto",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático CVT de 7 marchas",
    "price": 103890,
    "fipePrice": 111490,
    "priceVsFipe": "-R$ 7.600 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_601232-MLB120421356607_102026-O-fiat-pulse-impetus-10-turbo-200-flex-aut-20242024.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-6824646026-fiat-pulse-impetus-10-turbo-200-flex-aut-20242024-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Itajaí",
      "state": "SC",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex",
      "power": "130 cv (E) / 125 cv (G)",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de fábrica até 2027",
      "features": [
        "Versão topo de linha com frenagem autônoma de emergência",
        "Alerta de saída de faixa",
        "Painel 100% digital 7\"",
        "Teto bicolor"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 100k",
      "Pulse Impetus Topo",
      "Turbo 130cv",
      "ADAS"
    ],
    "financing": {
      "downPayment": 31167,
      "financedAmount": 72723,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2618
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-100k-renegade",
    "title": "Jeep Renegade Longitude 1.3 Turbo T270 Flex AT 2023",
    "modelCategory": "Jeep Renegade Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "120k",
    "badge": "Preço do anúncio",
    "year": 2025,
    "km": 15816,
    "color": "Preto Carbon",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático de 6 marchas",
    "price": 104890,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_620523-MLB117444626722_102026-O-jeep-renegade-13-t270-turbo-flex-sport-altitude-at6.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7778578782-jeep-renegade-13-t270-turbo-flex-sport-altitude-at6-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Belo Horizonte",
      "state": "MG",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Turbo T270 Flex",
      "power": "185 cv (Super potente)",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,8 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Garantia Jeep ativa",
      "features": [
        "Motor T270 de 185 cv",
        "Frenagem autônoma",
        "Faróis Full LED",
        "Bancos em couro",
        "Painel digital"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 100k",
      "SUV Médio",
      "Turbo 185cv",
      "Jeep"
    ],
    "financing": {
      "downPayment": 31467,
      "financedAmount": 73423,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2644
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-120k-dolphin-plus",
    "title": "BYD Dolphin Plus EV 204 cv / 60 kWh 2024",
    "modelCategory": "BYD Dolphin EV",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "160k",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 11800,
    "color": "Cinza com Teto Preto (Dual Color)",
    "fuel": "100% Elétrico (Bateria Blade 60.5 kWh)",
    "transmission": "Automático Direto",
    "price": 144990,
    "fipePrice": 148399,
    "priceVsFipe": "-R$ 3.409 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_771518-MLB121454532123_112026-O-byd-dolphin-eletrico-automatico.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5515978209-byd-dolphin-eletrico-automatico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Zona Norte",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Motor Elétrico 204 cv / 31,6 kgfm de torque",
      "power": "204 cv (0 a 100 km/h em 7,0 segundos!)",
      "range": "330 km (Inmetro) / até 420 km cidade",
      "battery": "60.5 kWh Bateria Blade",
      "costPerKm": "R$ 0,09 por km",
      "trunk": "345 Litros",
      "warranty": "Garantia até 2031",
      "features": [
        "Teto solar panorâmico",
        "Bancos dianteiros elétricos com aquecimento",
        "Piloto automático adaptativo (ACC)",
        "204 cavalos de potência"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 120k",
      "204 cv",
      "Teto Solar",
      "Blade 60 kWh"
    ],
    "financing": {
      "downPayment": 43497,
      "financedAmount": 101493,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3654
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-120k-pulse-abarth",
    "title": "Fiat Pulse Abarth 1.3 Turbo 185 cv Esportivo 2024",
    "modelCategory": "Fiat Pulse Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "120k",
    "badge": "Preço do anúncio",
    "year": "2023/2024",
    "km": 15400,
    "color": "Branco com Faixas Vermelhas Abarth",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático de 6 marchas com calibração Abarth",
    "price": 109990,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_942823-MLB117197193496_102026-O-fiat-pulse-abarth-13-turbo-16v-flex-aut-20232023.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5336683163-fiat-pulse-abarth-13-turbo-16v-flex-aut-20232023-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Maceió",
      "state": "AL",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Turbo T270 Abarth",
      "power": "185 cv / 27,5 kgfm (0 a 100 em 7,6s)",
      "consumptionCity": "10,0 km/l (G) / 6,8 km/l (E)",
      "consumptionRoad": "12,3 km/l (G) / 8,8 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia de fábrica ativa",
      "features": [
        "Edição especial Abarth com escapamento duplo esportivo",
        "Botão Poison no volante",
        "Rodas 17\" pretas",
        "Freio de mão eletrônico com Auto Hold"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 120k",
      "Pulse Abarth 185cv",
      "Esportivo Autêntico"
    ],
    "financing": {
      "downPayment": 32997,
      "financedAmount": 76993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2772
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "sug-120k-nivus-high",
    "title": "Volkswagen Nivus Highline 200 TSI Automático 2024",
    "modelCategory": "Volkswagen Nivus Automático",
    "isTarget": false,
    "isSuggestion": true,
    "priceTier": "120k",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 21300,
    "color": "Cinza Moonstone",
    "fuel": "Flex (Gasolina / Etanol)",
    "transmission": "Automático de 6 marchas",
    "price": 117900,
    "fipePrice": 117092,
    "priceVsFipe": "+R$ 808 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_858957-MLB117428525235_092026-O-volkswagen-nivus-highline.webp",
    "portal": "Mercado Livre",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5210374763-volkswagen-nivus-highline-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Gaspar",
      "state": "SC",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI Flex",
      "power": "128 cv (E) / 116 cv (G)",
      "consumptionCity": "12,1 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,2 km/l (G) / 10,1 km/l (E)",
      "trunk": "415 Litros (Porta-malas gigante)",
      "warranty": "Garantia Kavak Total de 2 Anos",
      "features": [
        "Versão topo de linha Highline",
        "Piloto Automático Adaptativo (ACC)",
        "Painel Active Info Display 10.25\"",
        "VW Play com conexão sem fio"
      ]
    },
    "cautelarStatus": "",
    "tags": [
      "Foto Real",
      "Até 120k",
      "Nivus Highline",
      "ACC",
      "Alphaville"
    ],
    "financing": {
      "downPayment": 35370,
      "financedAmount": 82530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2972
    },
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "tera-mpi-01",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera 2026",
    "title": "Volkswagen Tera 1.0 MPI Manual 2026",
    "badge": "Oferta de loja",
    "year": 2026,
    "km": 0,
    "color": "Branco Cristal",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Manual (5 marchas)",
    "price": 108490,
    "fipePrice": 108490,
    "priceVsFipe": "Tabela Oficial VW 2026",
    "image": "https://production.autoforce.com/uploads/version/profile_image/12623/model_main_webp_comprar-tera-mpi_76e15a6cb4.png.webp",
    "listingUrl": "https://soranavw.com.br/novos/tera",
    "dealer": {
      "name": "Sorana Volkswagen — Zona Norte",
      "type": "Concessionária Autorizada VW",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Santana",
      "address": "Av. Braz Leme, 2000 - Santana, São Paulo - SP",
      "whatsapp": "",
      "rating": 4.9,
      "reviewsCount": 420
    },
    "cautelarStatus": "",
    "cautelarCompany": "Zero KM Fábrica VW",
    "specs": {
      "engine": "1.0 MPI 3 Cilindros Aspirado 84 cv",
      "power": "84 cv",
      "torque": "10.3 kgfm",
      "trunk": "385 Litros",
      "consumptionCity": "13.6 km/l (G) / 9.6 km/l (E)",
      "consumptionRoad": "15.1 km/l (G) / 10.8 km/l (E)",
      "multimedia": "VW Play 8\" com espelhamento sem fio"
    },
    "equipment": [
      "6 Airbags de série",
      "Controle Eletrônico de Estabilidade (ESC)",
      "Frenagem Autônoma de Emergência (AEB)",
      "Faróis em Full LED",
      "Painel de instrumentos digital 8 polegadas",
      "Ar-condicionado e direção elétrica",
      "Sensor de estacionamento traseiro"
    ],
    "portal": "Sorana VW",
    "financing": {
      "downPayment": 32547,
      "financedAmount": 75943,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2737
    }
  },
  {
    "id": "tera-comfort-01",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera 2026",
    "title": "Volkswagen Tera Comfort 170 TSI Automático 2026",
    "badge": "Oferta de loja",
    "year": 2026,
    "km": 0,
    "color": "Prata Lunar",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático (6 marchas Tiptronic)",
    "price": 134790,
    "fipePrice": 134790,
    "priceVsFipe": "Tabela Oficial VW 2026",
    "image": "https://vigoritovw.com.br/wp-content/uploads/sites/5/2025/05/25_0002_STILL_TERA_COMF_170TSI_AQ_MY26_3_4_FRENTE_R4R4_PRATA_LUNAR_ESTU_9000X6000px-1-e1779733521834.png",
    "listingUrl": "https://vigoritovw.com.br/novos/tera/",
    "dealer": {
      "name": "Vigorito VW — Santo André / ABC",
      "type": "Concessionária Autorizada VW",
      "city": "Santo André",
      "state": "SP",
      "neighborhood": "Centro",
      "address": "Av. Industrial, 1100 - Santo André - SP",
      "whatsapp": "",
      "rating": 4.8,
      "reviewsCount": 510
    },
    "cautelarStatus": "",
    "cautelarCompany": "Zero KM Fábrica VW",
    "specs": {
      "engine": "1.0 170 TSI Turbo Flex 116 cv",
      "power": "116 cv",
      "torque": "16.8 kgfm",
      "trunk": "385 Litros",
      "consumptionCity": "12.8 km/l (G) / 9.1 km/l (E)",
      "consumptionRoad": "14.6 km/l (G) / 10.3 km/l (E)",
      "multimedia": "VW Play 10.1\" Touch HD"
    },
    "equipment": [
      "Câmbio Automático 6 marchas Tiptronic com paddle shifts",
      "Piloto Automático Adaptativo (ACC)",
      "Chave presencial Kessy com partida por botão",
      "Carregador de celular por indução",
      "Rodas de liga leve aro 16 diamantadas",
      "Câmera de ré com guias dinâmicas"
    ],
    "portal": "Vigorito VW",
    "financing": {
      "downPayment": 40437,
      "financedAmount": 94353,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3400
    }
  },
  {
    "id": "byd-dolphin-gs-hatch",
    "isTarget": true,
    "modelCategory": "BYD Dolphin 100% Elétrico",
    "title": "BYD Dolphin EV GS 44.9 kWh (Hatch Médio) 2024",
    "badge": "Preço do anúncio",
    "year": 2025,
    "km": 39000,
    "color": "Cinza Afterglow",
    "fuel": "100% Elétrico",
    "transmission": "Automático Elétrico Direto",
    "price": 104900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_779012-MLB116376765097_082026-O-dolphin-ev-gs-eletrico.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5087599037-dolphin-ev-gs-eletrico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Franco da Rocha",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "rating": 4.9,
      "reviewsCount": 380,
      "verified": true
    },
    "cautelarStatus": "",
    "cautelarCompany": "Super Visão Aprovado",
    "specs": {
      "engine": "Motor Elétrico Síncrono Ímã Permanente 95 cv",
      "power": "95 cv",
      "torque": "18.3 kgfm",
      "trunk": "345 Litros",
      "range": "291 km (PBEV Inmetro) / 380 km urbano",
      "battery": "44.9 kWh Blade Battery",
      "chargeTime": "30 min (30% a 80% DC 60kW)"
    },
    "equipment": [
      "Bateria Blade LFP com 8 anos de garantia",
      "Central multimídia giratória de 12.8 polegadas",
      "Câmeras 360 graus com visão panorâmica e 3D",
      "Função V2L (Vehicle-to-Load) para alimentar aparelhos externos",
      "Bancos com ajuste elétrico",
      "Espaço interno plano de entre-eixos de 2,70 metros"
    ],
    "portal": "Mercado Livre",
    "financing": {
      "downPayment": 31470,
      "financedAmount": 73430,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2644
    },
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "byd-dolphin-plus-sport",
    "isTarget": true,
    "modelCategory": "BYD Dolphin 100% Elétrico",
    "title": "BYD Dolphin Plus 60.5 kWh 204 cv Esportivo 2024",
    "badge": "Preço do anúncio",
    "year": 2025,
    "km": 12000,
    "color": "Branco e Preto Bitom",
    "fuel": "100% Elétrico",
    "transmission": "Automático Elétrico Direto",
    "price": 146900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_903384-MLB120354977071_102026-O-byd-dolphin-plus-00-ev-aut-5p-electrico.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5476218125-byd-dolphin-plus-00-ev-aut-5p-electrico-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Zona Norte",
      "whatsapp": "",
      "rating": 5,
      "reviewsCount": 290,
      "verified": true
    },
    "cautelarStatus": "",
    "cautelarCompany": "DEKRA Vistoria Cautelar",
    "specs": {
      "engine": "Motor Elétrico de Alta Performance 204 cv",
      "power": "204 cv",
      "torque": "31.6 kgfm (0 a 100 em 7.0s)",
      "trunk": "345 Litros",
      "range": "330 km (PBEV Inmetro) / 420 km urbano",
      "battery": "60.5 kWh Blade Battery",
      "chargeTime": "30 min (30% a 80% DC 80kW)"
    },
    "equipment": [
      "Motor esportivo de 204 cv (0 a 100 km/h em 7 segundos)",
      "Teto solar panorâmico panorâmico de vidro com cortina elétrica",
      "Piloto automático adaptativo (ACC) e assistente de faixa",
      "Frenagem autônoma de emergência e leitor de placas",
      "Rodas de liga leve aro 17 diamantadas bicolores",
      "Bancos esportivos dianteiros aquecidos com ajuste elétrico"
    ],
    "portal": "Mercado Livre",
    "financing": {
      "downPayment": 44070,
      "financedAmount": 102830,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3702
    },
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-hybrid-audace-01",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Audace 1.0 Turbo 200 Hybrid CVT 2025",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 4500,
    "color": "Cinza Silverstone",
    "fuel": "Híbrido Flex (Bio-Hybrid MHEV 12V)",
    "transmission": "Automático CVT (7 marchas simuladas)",
    "price": 116790,
    "fipePrice": 111110,
    "priceVsFipe": "+R$ 5.680 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_683710-MLB118249744576_102026-O-fiat-pulse-10-turbo-200-hybrid-audace-cvt.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7856758606-fiat-pulse-10-turbo-200-hybrid-audace-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Campo Grande",
      "state": "MS",
      "neighborhood": "",
      "whatsapp": "",
      "rating": 4.9,
      "reviewsCount": 440,
      "verified": true
    },
    "cautelarStatus": "",
    "cautelarCompany": "Super Visão Laudo Aprovado",
    "specs": {
      "engine": "1.0 Turbo 200 + Sistema Híbrido Leve 12V (Bio-Hybrid)",
      "power": "130 cv",
      "torque": "20.4 kgfm",
      "trunk": "370 Litros",
      "consumptionCity": "13.4 km/l (G) / 9.3 km/l (E)",
      "consumptionRoad": "14.4 km/l (G) / 10.2 km/l (E)",
      "multimedia": "Central Multimídia 8.4\" com Apple CarPlay/Android Auto sem fio"
    },
    "equipment": [
      "Sistema híbrido com motor elétrico auxiliar (economia de até 15% de combustível)",
      "Isenção do rodízio em SP / desconto de IPVA para veículos híbridos",
      "Câmbio automático CVT de 7 marchas com modo Sport",
      "Partida remota do motor pela chave",
      "Carregador de smartphone sem fio por indução",
      "Sensor de chuva e acendimento automático dos faróis"
    ],
    "portal": "Mercado Livre",
    "financing": {
      "downPayment": 35037,
      "financedAmount": 81753,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2944
    },
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "pulse-hybrid-impetus-01",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Impetus 1.0 Turbo 200 Hybrid Flex Aut 2025",
    "badge": "Abaixo da FIPE",
    "year": 2026,
    "km": 7000,
    "color": "Branco Banchisa com Teto Preto",
    "fuel": "Híbrido Flex (Bio-Hybrid MHEV 12V)",
    "transmission": "Automático CVT (7 marchas simuladas)",
    "price": 129900,
    "fipePrice": 130449,
    "priceVsFipe": "-R$ 549 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_612654-MLB118853258298_102026-O-fiat-pulse-10-impetus-turbo-200-hybrid-flex-aut-5p-hibr.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7917009844-fiat-pulse-10-impetus-turbo-200-hybrid-flex-aut-5p-hibr-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Serra",
      "state": "ES",
      "neighborhood": "",
      "whatsapp": "",
      "rating": 4.8,
      "reviewsCount": 395,
      "verified": true
    },
    "cautelarStatus": "",
    "cautelarCompany": "DEKRA Vistoria Aprovada",
    "specs": {
      "engine": "1.0 Turbo 200 Bio-Hybrid Flex 130 cv",
      "power": "130 cv",
      "torque": "20.4 kgfm",
      "trunk": "370 Litros",
      "consumptionCity": "13.8 km/l (G) / 9.6 km/l (E)",
      "consumptionRoad": "14.8 km/l (G) / 10.4 km/l (E)",
      "multimedia": "Central Multimídia Uconnect 10.1\" Touch"
    },
    "equipment": [
      "Motor Híbrido Flex Bio-Hybrid (livre de rodízio municipal em SP)",
      "Painel de instrumentos digital personalizável Full Digital 7\"",
      "Pintura bicolor com teto preto Volcano",
      "Bancos revestidos em couro com costuras especiais",
      "Frenagem autônoma de emergência (AEB) e alerta de saída de faixa",
      "Rodas de liga leve aro 17 diamantadas"
    ],
    "portal": "Mercado Livre",
    "financing": {
      "downPayment": 38970,
      "financedAmount": 90930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3274
    },
    "priceTier": null,
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "mlb-5112863011",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Impetus 1.0 Turbo 200 Flex CVT",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": null,
    "color": "Não informada",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 109990,
    "fipePrice": 121533,
    "priceVsFipe": "-R$ 11.543 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_738415-MLB116582565461_082026-O-fiat-pulse-impetus-10-tb-flex-aut-2025.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5112863011-fiat-pulse-impetus-10-tb-flex-aut-2025-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex (3 cilindros)",
      "power": "130 cv (E) / 125 cv (G) - 20,4 kgfm de torque",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia Localiza de 360 dias com assistência 24h",
      "features": [
        "Motor Turbo 200 de 130cv",
        "Modo Sport com botão no volante",
        "Faróis e Lanternas em LED",
        "Central Multimídia Uconnect",
        "Direção Elétrica com ajuste de altura",
        "Rodas de Liga Leve aro 16"
      ]
    },
    "financing": {
      "downPayment": 32997,
      "financedAmount": 76993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2772
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Mercado Livre"
    ],
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "mlb-7275936400",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Abarth 1.3 Turbo 270 Flex AT",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": null,
    "color": "Branca",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 119700,
    "fipePrice": 126922,
    "priceVsFipe": "-R$ 7.222 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_844208-MLB115181370674_082026-O-fiat-pulse-abarth-13-turbo-270-flex-aut-5p.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7275936400-fiat-pulse-abarth-13-turbo-270-flex-aut-5p-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Zona Sul",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex (3 cilindros)",
      "power": "130 cv (E) / 125 cv (G) - 20,4 kgfm de torque",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia Localiza de 360 dias com assistência 24h",
      "features": [
        "Motor Turbo 200 de 130cv",
        "Modo Sport com botão no volante",
        "Faróis e Lanternas em LED",
        "Central Multimídia Uconnect",
        "Direção Elétrica com ajuste de altura",
        "Rodas de Liga Leve aro 16"
      ]
    },
    "financing": {
      "downPayment": 35910,
      "financedAmount": 83790,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3017
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Mercado Livre"
    ],
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "mlb-5095157929",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera Automático",
    "title": "Volkswagen Tera High 1.0 TSI Automático",
    "badge": "Preço do anúncio",
    "year": 2026,
    "km": 4100,
    "color": "Não informada",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático 6 marchas",
    "price": 131900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://http2.mlstatic.com/D_NQ_NP_699644-MLB116499191805_082026-O-volkswagen-tera-10-high-tsi-aut-4p.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-5095157929-volkswagen-tera-10-high-tsi-aut-4p-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Taubaté",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 170 TSI Turbo Flex (3 cilindros)",
      "power": "116 cv (E) / 109 cv (G) - 16,8 kgfm torque",
      "consumptionCity": "12,6 km/l (G) / 9,0 km/l (E)",
      "consumptionRoad": "14,8 km/l (G) / 10,5 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Integral de Fábrica VW até 2028 (3 anos)",
      "features": [
        "SUV de nova geração VW baseado na plataforma moderna A00",
        "Central VW Play de 10.1\" com IA Otto integrada",
        "6 Airbags de série + Frenagem Autônoma de Emergência",
        "Faróis em LED com DRL assinatura VW",
        "Direção elétrica super leve e controle de estabilidade"
      ]
    },
    "financing": {
      "downPayment": 39570,
      "financedAmount": 92330,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3324
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Mercado Livre"
    ],
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "mlb-6894082160",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Impetus 1.0 Turbo 200 Flex CVT",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": null,
    "color": "Não informada",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 99990,
    "fipePrice": 103711,
    "priceVsFipe": "-R$ 3.721 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_900910-MLB113032370379_062026-O-fiat-pulse-10-turbo-200-flex-impetus-cvt.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-6894082160-fiat-pulse-10-turbo-200-flex-impetus-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex (3 cilindros)",
      "power": "130 cv (E) / 125 cv (G) - 20,4 kgfm de torque",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia Localiza de 360 dias com assistência 24h",
      "features": [
        "Motor Turbo 200 de 130cv",
        "Modo Sport com botão no volante",
        "Faróis e Lanternas em LED",
        "Central Multimídia Uconnect",
        "Direção Elétrica com ajuste de altura",
        "Rodas de Liga Leve aro 16"
      ]
    },
    "financing": {
      "downPayment": 29997,
      "financedAmount": 69993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2520
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Mercado Livre"
    ],
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "mlb-7896886766",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse Drive 1.0 Turbo 200 Flex CVT",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": null,
    "color": "Não informada",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 84490,
    "fipePrice": 89699,
    "priceVsFipe": "-R$ 5.209 vs FIPE",
    "image": "https://http2.mlstatic.com/D_NQ_NP_818563-MLB120318753861_102026-O-fiat-pulse-10-turbo-200-flex-drive-cvt.webp",
    "listingUrl": "https://carro.mercadolivre.com.br/MLB-7896886766-fiat-pulse-10-turbo-200-flex-drive-cvt-_JM",
    "dealer": {
      "name": "Loja no Mercado Livre",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Centro",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex (3 cilindros)",
      "power": "130 cv (E) / 125 cv (G) - 20,4 kgfm de torque",
      "consumptionCity": "12,0 km/l (G) / 8,5 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Garantia Localiza de 360 dias com assistência 24h",
      "features": [
        "Motor Turbo 200 de 130cv",
        "Modo Sport com botão no volante",
        "Faróis e Lanternas em LED",
        "Central Multimídia Uconnect",
        "Direção Elétrica com ajuste de altura",
        "Rodas de Liga Leve aro 16"
      ]
    },
    "financing": {
      "downPayment": 25347,
      "financedAmount": 59143,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2130
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Mercado Livre"
    ],
    "portal": "Mercado Livre",
    "verifiedAt": "2026-12-16"
  },
  {
    "id": "cnm-8514454",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse 1.0 Audace CVT 200 Turbo",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 43084,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 81299,
    "fipePrice": 84022,
    "priceVsFipe": "-R$ 2.723 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/991701/8514454/fiat-pulse-em-sao-paulo-sp-9b7f893a.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-pulse-1.0-audace-cvt-200-turbo-4p-2022-automatico-cinza-RS81299/id-8514454/",
    "dealer": {
      "name": "Lions Seminovos São Miguel",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
      "power": "107 cv a 130 cv",
      "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT",
        "Central Multimídia Uconnect",
        "Faróis em LED",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 24390,
      "financedAmount": 56909,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2049
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9269963",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse 1.3 Drive 8V",
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 36591,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 84900,
    "fipePrice": 78639,
    "priceVsFipe": "+R$ 6.261 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/945899/9269963/fiat-pulse-em-limeira-sp-195a585d.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-limeira/fiat-pulse-1.3-drive-8v-4p-2022-automatico-preta-RS84900/id-9269963/",
    "dealer": {
      "name": "Strada Automoveis",
      "city": "Limeira",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
      "power": "107 cv a 130 cv",
      "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT",
        "Central Multimídia Uconnect",
        "Faróis em LED",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 25470,
      "financedAmount": 59430,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2140
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-8512357",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse 1.0 Audace CVT 200 Turbo",
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 43084,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 86099,
    "fipePrice": 84022,
    "priceVsFipe": "+R$ 2.077 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/869319/8512357/fiat-pulse-em-osasco-sp-7ea814b6.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-osasco/fiat-pulse-1.0-audace-cvt-200-turbo-4p-2022-automatico-cinza-RS86099/id-8512357/",
    "dealer": {
      "name": "Lions Osasco",
      "city": "Osasco",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
      "power": "107 cv a 130 cv",
      "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT",
        "Central Multimídia Uconnect",
        "Faróis em LED",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 25830,
      "financedAmount": 60269,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2170
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9280522",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse 1.3 Drive 8V",
    "badge": "Acima da FIPE",
    "year": 2023,
    "km": 78746,
    "color": "Azul",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89900,
    "fipePrice": 84908,
    "priceVsFipe": "+R$ 4.992 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1497913/9280522/fiat-pulse-em-sao-paulo-sp-b39a2c95.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-pulse-1.3-drive-8v-4p-2023-automatico-azul-RS89900/id-9280522/",
    "dealer": {
      "name": "Rocha Motors",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
      "power": "107 cv a 130 cv",
      "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT",
        "Central Multimídia Uconnect",
        "Faróis em LED",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 26970,
      "financedAmount": 62930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2266
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9246504",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini GS Elétrico",
    "badge": "Abaixo da FIPE",
    "year": 2026,
    "km": 0,
    "color": "Preta",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 98500,
    "fipePrice": 108823,
    "priceVsFipe": "-R$ 10.323 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1483315/9246504/byd-dolphin-mini-em-jau-sp-10519079e629-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-jau/byd-dolphin-mini-gs-eletrico-2026-automatico-preta-RS98500/id-9246504/",
    "dealer": {
      "name": "Gabriel Santoro Batista",
      "city": "Jaú",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 55 kW (Bateria Blade 38 kWh)",
      "power": "75 cv • 13,8 kgfm",
      "range": "280 km (PBEV) / ~340 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 30-80% em ~30 min",
      "trunk": "230 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 10.1\"",
        "6 Airbags",
        "Carregador por Indução"
      ]
    },
    "financing": {
      "downPayment": 29550,
      "financedAmount": 68950,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2483
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9066694",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini GS Elétrico",
    "badge": "Acima da FIPE",
    "year": 2025,
    "km": 50800,
    "color": "Branca",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 109890,
    "fipePrice": 101757,
    "priceVsFipe": "+R$ 8.133 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/100034/9066694/byd-dolphin-mini-em-sao-paulo-sp-76105d1f.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/byd-dolphin-mini-gs-eletrico-2025-automatico-branca-RS109890/id-9066694/",
    "dealer": {
      "name": "Yellow Car Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 55 kW (Bateria Blade 38 kWh)",
      "power": "75 cv • 13,8 kgfm",
      "range": "280 km (PBEV) / ~340 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 30-80% em ~30 min",
      "trunk": "230 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 10.1\"",
        "6 Airbags",
        "Carregador por Indução"
      ]
    },
    "financing": {
      "downPayment": 32967,
      "financedAmount": 76923,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2770
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-8802050",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini GS Elétrico",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 0,
    "color": "Preta",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 109900,
    "fipePrice": 108823,
    "priceVsFipe": "+R$ 1.077 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1322772/8802050/byd-dolphin-mini-em-aruja-sp-6ec47a2f.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-poa/byd-dolphin-mini-gs-eletrico-2026-automatico-preta-RS109900/id-8802050/",
    "dealer": {
      "name": "Lions Seminovos Poa",
      "city": "Poá",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 55 kW (Bateria Blade 38 kWh)",
      "power": "75 cv • 13,8 kgfm",
      "range": "280 km (PBEV) / ~340 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 30-80% em ~30 min",
      "trunk": "230 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 10.1\"",
        "6 Airbags",
        "Carregador por Indução"
      ]
    },
    "financing": {
      "downPayment": 32970,
      "financedAmount": 76930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2770
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-8802000",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini GS Elétrico",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 0,
    "color": "Preta",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 109900,
    "fipePrice": 108823,
    "priceVsFipe": "+R$ 1.077 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1306834/8802000/byd-dolphin-mini-em-piracicaba-sp-7f3cbe5b.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-piracicaba/byd-dolphin-mini-gs-eletrico-2026-automatico-preta-RS109900/id-8802000/",
    "dealer": {
      "name": "Lions Seminovos Piracicaba",
      "city": "Piracicaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 55 kW (Bateria Blade 38 kWh)",
      "power": "75 cv • 13,8 kgfm",
      "range": "280 km (PBEV) / ~340 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 30-80% em ~30 min",
      "trunk": "230 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 10.1\"",
        "6 Airbags",
        "Carregador por Indução"
      ]
    },
    "financing": {
      "downPayment": 32970,
      "financedAmount": 76930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2770
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9300899",
    "isTarget": true,
    "modelCategory": "BYD Dolphin EV",
    "title": "BYD Dolphin EV GS Elétrico",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 7791,
    "color": "Cinza",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 126800,
    "fipePrice": 115077,
    "priceVsFipe": "+R$ 11.723 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/91982/9300899/byd-dolphin-em-sorocaba-sp-0c6b48d4.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/byd-dolphin-ev-gs-eletrico-2024-automatico-cinza-RS126800/id-9300899/",
    "dealer": {
      "name": "Silverio Multimarcas",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico (Bateria Blade 44,9 kWh)",
      "power": "95 cv • 18,3 kgfm",
      "range": "291 km (PBEV) / ~360 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC",
      "trunk": "250 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 12.8\"",
        "Câmera 360°",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 38040,
      "financedAmount": 88760,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3196
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9302331",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera Automático",
    "title": "Volkswagen Tera 1.0 TSI 170 Comfort 12V",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 7997,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 115900,
    "fipePrice": 113726,
    "priceVsFipe": "+R$ 2.174 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/88556/9302331/volkswagen-tera-em-jundiai-sp-9a66fd36.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-jundiai/volkswagen-tera-1.0-tsi-170-comfort-12v-4p-2026-automatico-preta-RS115900/id-9302331/",
    "dealer": {
      "name": "Dblack Motors",
      "city": "Jundiaí",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 34770,
      "financedAmount": 81130,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2921
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9313148",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera Automático",
    "title": "Volkswagen Tera 1.0 TSI 170 Comfort 12V",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 42602,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 116890,
    "fipePrice": 113726,
    "priceVsFipe": "+R$ 3.164 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87022/9313148/volkswagen-tera-em-aracatuba-sp-8e96f5a9.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-aracatuba/volkswagen-tera-1.0-tsi-170-comfort-12v-4p-2026-automatico-outra-RS116890/id-9313148/",
    "dealer": {
      "name": "LOCALIZA SEMINOVOS Vila São Paulo Araçatuba",
      "city": "Araçatuba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 35067,
      "financedAmount": 81823,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2946
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9307438",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera 2026",
    "title": "Volkswagen Tera 1.0 MPI 12V",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 38161,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Manual",
    "price": 94990,
    "fipePrice": 92126,
    "priceVsFipe": "+R$ 2.864 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/225698/9307438/volkswagen-tera-em-sao-paulo-sp-f1bad0ce.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/volkswagen-tera-1.0-mpi-12v-4p-2026-mecanico-outra-RS94990/id-9307438/",
    "dealer": {
      "name": "Localiza Seminovos Jardim Silva Teles  São Paulo",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 28497,
      "financedAmount": 66493,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2394
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9298002",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera 2026",
    "title": "Volkswagen Tera 1.0 MPI 12V",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 41248,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Manual",
    "price": 95090,
    "fipePrice": 92126,
    "priceVsFipe": "+R$ 2.964 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87014/9298002/volkswagen-tera-em-ribeirao-preto-sp-219561d9.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-ribeirao-preto/volkswagen-tera-1.0-mpi-12v-4p-2026-mecanico-preta-RS95090/id-9298002/",
    "dealer": {
      "name": "Localiza Seminovos Ribeirão Preto",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 28527,
      "financedAmount": 66563,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2397
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9312984",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera 2026",
    "title": "Volkswagen Tera 1.0 MPI 12V",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 41506,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Manual",
    "price": 95090,
    "fipePrice": 92126,
    "priceVsFipe": "+R$ 2.964 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87003/9312984/volkswagen-tera-em-campinas-sp-c0b14dc5.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/volkswagen-tera-1.0-mpi-12v-4p-2026-mecanico-outra-RS95090/id-9312984/",
    "dealer": {
      "name": "LOCALIZA SEMINOVOS Guanabara Campinas",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 28527,
      "financedAmount": 66563,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2397
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9320381",
    "isTarget": false,
    "modelCategory": "Renault Kardian Automático",
    "title": "Renault Kardian 1.0 Evolution Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 40974,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 79900,
    "fipePrice": 87313,
    "priceVsFipe": "-R$ 7.413 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/52402/9320381/renault-kardian-em-sao-paulo-sp-43f75fd3.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/renault-kardian-1.0-evolution-turbo-12v-4p-2025-automatico-cinza-RS79900/id-9320381/",
    "dealer": {
      "name": "Miami Center Car",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TCe Turbo Flex (3 cilindros)",
      "power": "125 cv (E) / 120 cv (G) • 22,4 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,0 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,7 km/l (E)",
      "trunk": "358 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático EDC 6 marchas",
        "6 Airbags",
        "Painel Digital 7\"",
        "Freio de Estacionamento Eletrônico (versões topo)"
      ]
    },
    "financing": {
      "downPayment": 23970,
      "financedAmount": 55930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2014
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-8690325",
    "isTarget": false,
    "modelCategory": "Renault Kardian Automático",
    "title": "Renault Kardian 1.0 Techno Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 40221,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 86299,
    "fipePrice": 92731,
    "priceVsFipe": "-R$ 6.432 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/978934/8690325/renault-kardian-em-campinas-sp-1ff206b1.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/renault-kardian-1.0-techno-turbo-12v-4p-2025-automatico-prata-RS86299/id-8690325/",
    "dealer": {
      "name": "Lions Campinas",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TCe Turbo Flex (3 cilindros)",
      "power": "125 cv (E) / 120 cv (G) • 22,4 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,0 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,7 km/l (E)",
      "trunk": "358 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático EDC 6 marchas",
        "6 Airbags",
        "Painel Digital 7\"",
        "Freio de Estacionamento Eletrônico (versões topo)"
      ]
    },
    "financing": {
      "downPayment": 25890,
      "financedAmount": 60409,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2175
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9305678",
    "isTarget": false,
    "modelCategory": "Renault Kardian Automático",
    "title": "Renault Kardian 1.0 Premier Edition Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 51000,
    "color": "Laranja",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 88900,
    "fipePrice": 97554,
    "priceVsFipe": "-R$ 8.654 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1440620/9305678/renault-kardian-em-sao-paulo-sp-cd5cbfdd.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/renault-kardian-1.0-premier-edition-turbo-12v-4p-2025-automatico-laranja-RS88900/id-9305678/",
    "dealer": {
      "name": "Z8 Motors",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TCe Turbo Flex (3 cilindros)",
      "power": "125 cv (E) / 120 cv (G) • 22,4 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,0 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,7 km/l (E)",
      "trunk": "358 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático EDC 6 marchas",
        "6 Airbags",
        "Painel Digital 7\"",
        "Freio de Estacionamento Eletrônico (versões topo)"
      ]
    },
    "financing": {
      "downPayment": 26670,
      "financedAmount": 62230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2241
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9280143",
    "isTarget": false,
    "modelCategory": "Fiat Fastback Automático",
    "title": "Fiat Fastback 1.0 CVT Audace 200 Turbo",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 34400,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 92900,
    "fipePrice": 97423,
    "priceVsFipe": "-R$ 4.523 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1449804/9280143/fiat-fastback-em-sao-paulo-sp-ecb3c263.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-fastback-1.0-cvt-audace-200-turbo-4p-2023-automatico-outra-RS92900/id-9280143/",
    "dealer": {
      "name": "Roma Sp Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Turbo 270 Flex",
      "power": "130 cv (T200) / 185 cv (T270)",
      "consumptionCity": "11,9 km/l (G) / 8,4 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "516 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 516L",
        "Faróis Full LED",
        "Freio de Mão Eletrônico Auto-Hold",
        "Central Multimídia Uconnect"
      ]
    },
    "financing": {
      "downPayment": 27870,
      "financedAmount": 65030,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2341
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9147972",
    "isTarget": false,
    "modelCategory": "Fiat Fastback Automático",
    "title": "Fiat Fastback 1.0 CVT Impetus 200 Turbo",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 77000,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 99900,
    "fipePrice": 102177,
    "priceVsFipe": "-R$ 2.277 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/772157/9147972/fiat-fastback-em-sorocaba-sp-5ba032e9.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/fiat-fastback-1.0-cvt-impetus-200-turbo-4p-2023-automatico-prata-RS99900/id-9147972/",
    "dealer": {
      "name": "Brasil Car Multimarcas",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Turbo 270 Flex",
      "power": "130 cv (T200) / 185 cv (T270)",
      "consumptionCity": "11,9 km/l (G) / 8,4 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "516 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 516L",
        "Faróis Full LED",
        "Freio de Mão Eletrônico Auto-Hold",
        "Central Multimídia Uconnect"
      ]
    },
    "financing": {
      "downPayment": 29970,
      "financedAmount": 69930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2518
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9222505",
    "isTarget": false,
    "modelCategory": "Fiat Fastback Automático",
    "title": "Fiat Fastback 1.3 Limited Edition AT6 270 Turbo",
    "badge": "Acima da FIPE",
    "year": 2023,
    "km": 60000,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 105900,
    "fipePrice": 105896,
    "priceVsFipe": "+R$ 4 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/996682/9222505/fiat-fastback-em-limeira-sp-62de4452.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-limeira/fiat-fastback-1.3-limited-edition-at6-270-turbo-4p-2023-mecanico-cinza-RS105900/id-9222505/",
    "dealer": {
      "name": "Gam Motors",
      "city": "Limeira",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Turbo 270 Flex",
      "power": "130 cv (T200) / 185 cv (T270)",
      "consumptionCity": "11,9 km/l (G) / 8,4 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "516 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 516L",
        "Faróis Full LED",
        "Freio de Mão Eletrônico Auto-Hold",
        "Central Multimídia Uconnect"
      ]
    },
    "financing": {
      "downPayment": 31770,
      "financedAmount": 74130,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2669
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-8609079",
    "isTarget": false,
    "modelCategory": "Volkswagen T-Cross Automático",
    "title": "Volkswagen T-Cross 1.4 TSI Highline 250 16V",
    "badge": "Abaixo da FIPE",
    "year": 2021,
    "km": 68000,
    "color": "Vermelha",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 102990,
    "fipePrice": 104530,
    "priceVsFipe": "-R$ 1.540 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/237099/8609079/volkswagen-t-cross-em-campinas-sp-c76de8ef.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/volkswagen-t-cross-1.4-tsi-highline-250-16v-4p-2021-automatico-vermelha-RS102990/id-8609079/",
    "dealer": {
      "name": "3G Motors",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI / 1.4 250 TSI Flex",
      "power": "128 cv (200 TSI) / 150 cv (250 TSI)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,0 km/l (E)",
      "trunk": "373 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags (5 estrelas Latin NCAP)",
        "Câmbio Automático 6 marchas",
        "VW Play",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 30897,
      "financedAmount": 72093,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2596
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-9002519",
    "isTarget": false,
    "modelCategory": "Volkswagen T-Cross Automático",
    "title": "Volkswagen T-Cross 1.0 TSI 200 12V",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 60069,
    "color": "Branca",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 109900,
    "fipePrice": 102558,
    "priceVsFipe": "+R$ 7.342 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/993908/9002519/volkswagen-t-cross-em-jundiai-sp-195405a0.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-jundiai/volkswagen-t-cross-1.0-tsi-200-12v-4p-2024-automatico-branca-RS109900/id-9002519/",
    "dealer": {
      "name": "Martini Motors",
      "city": "Jundiaí",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI / 1.4 250 TSI Flex",
      "power": "128 cv (200 TSI) / 150 cv (250 TSI)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,0 km/l (E)",
      "trunk": "373 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags (5 estrelas Latin NCAP)",
        "Câmbio Automático 6 marchas",
        "VW Play",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 32970,
      "financedAmount": 76930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2770
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-9286354",
    "isTarget": false,
    "modelCategory": "Volkswagen Nivus Automático",
    "title": "Volkswagen Nivus 1.0 TSI 200 Comfortline",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 88100,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 83900,
    "fipePrice": 96808,
    "priceVsFipe": "-R$ 12.908 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1449804/9286354/volkswagen-nivus-em-sao-paulo-sp-35aaa283.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/volkswagen-nivus-1.0-tsi-200-comfortline-4p-2023-automatico-outra-RS83900/id-9286354/",
    "dealer": {
      "name": "Roma Sp Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI Turbo Flex",
      "power": "128 cv (E) / 116 cv (G) • 20,4 kgfm",
      "consumptionCity": "12,1 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,2 km/l (G) / 10,1 km/l (E)",
      "trunk": "415 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "ACC (Piloto Automático Adaptativo)",
        "Frenagem Autônoma (AEB)",
        "VW Play 10.1\"",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 25170,
      "financedAmount": 58730,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2115
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-8635548",
    "isTarget": false,
    "modelCategory": "Volkswagen Nivus Automático",
    "title": "Volkswagen Nivus 1.0 TSI 200 Comfortline",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 70847,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 90499,
    "fipePrice": 100674,
    "priceVsFipe": "-R$ 10.175 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/869312/8635548/volkswagen-nivus-em-sao-bernardo-do-campo-sp-a55fb8fb.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-bernardo-do-campo/volkswagen-nivus-1.0-tsi-200-comfortline-4p-2024-automatico-preta-RS90499/id-8635548/",
    "dealer": {
      "name": "Lions São Bernardo Do Campo",
      "city": "São Bernardo do Campo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI Turbo Flex",
      "power": "128 cv (E) / 116 cv (G) • 20,4 kgfm",
      "consumptionCity": "12,1 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,2 km/l (G) / 10,1 km/l (E)",
      "trunk": "415 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "ACC (Piloto Automático Adaptativo)",
        "Frenagem Autônoma (AEB)",
        "VW Play 10.1\"",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 27150,
      "financedAmount": 63349,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2281
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9098873",
    "isTarget": false,
    "modelCategory": "Volkswagen Nivus Automático",
    "title": "Volkswagen Nivus 1.0 TSI 200 Comfortline",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 11907,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 92399,
    "fipePrice": 100674,
    "priceVsFipe": "-R$ 8.275 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1343086/9098873/volkswagen-nivus-em-mogi-das-cruzes-sp-c0724502.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-mogi-das-cruzes/volkswagen-nivus-1.0-tsi-200-comfortline-4p-2024-automatico-cinza-RS92399/id-9098873/",
    "dealer": {
      "name": "Lions Seminovos Mogi Das Cruzes",
      "city": "Mogi das Cruzes",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI Turbo Flex",
      "power": "128 cv (E) / 116 cv (G) • 20,4 kgfm",
      "consumptionCity": "12,1 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,2 km/l (G) / 10,1 km/l (E)",
      "trunk": "415 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "ACC (Piloto Automático Adaptativo)",
        "Frenagem Autônoma (AEB)",
        "VW Play 10.1\"",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 27720,
      "financedAmount": 64679,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2329
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9046230",
    "isTarget": false,
    "modelCategory": "Volkswagen Nivus Automático",
    "title": "Volkswagen Nivus 1.0 TSI 200 Comfortline",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 14393,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 92399,
    "fipePrice": 100674,
    "priceVsFipe": "-R$ 8.275 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1401726/9046230/volkswagen-nivus-em-indaiatuba-sp-ff241322.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-indaiatuba/volkswagen-nivus-1.0-tsi-200-comfortline-4p-2024-automatico-cinza-RS92399/id-9046230/",
    "dealer": {
      "name": "Lions Seminovos Indaiatuba",
      "city": "Indaiatuba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI Turbo Flex",
      "power": "128 cv (E) / 116 cv (G) • 20,4 kgfm",
      "consumptionCity": "12,1 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,2 km/l (G) / 10,1 km/l (E)",
      "trunk": "415 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "ACC (Piloto Automático Adaptativo)",
        "Frenagem Autônoma (AEB)",
        "VW Play 10.1\"",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 27720,
      "financedAmount": 64679,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2329
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9318549",
    "isTarget": false,
    "modelCategory": "Chevrolet Tracker Automático",
    "title": "Chevrolet Tracker 1.0 Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2021,
    "km": 90800,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 77900,
    "fipePrice": 83684,
    "priceVsFipe": "-R$ 5.784 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1433660/9318549/chevrolet-tracker-em-sao-paulo-sp-f5c78a13.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/chevrolet-tracker-1.0-turbo-12v-4p-2021-automatico-cinza-RS77900/id-9318549/",
    "dealer": {
      "name": "Diretocar",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo / 1.2 Turbo Flex",
      "power": "116 cv (1.0T) / 133 cv (1.2T)",
      "consumptionCity": "11,2 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,6 km/l (G) / 9,6 km/l (E)",
      "trunk": "393 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "MyLink com Wi-Fi nativo",
        "Câmbio Automático 6 marchas",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 23370,
      "financedAmount": 54530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1963
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9266572",
    "isTarget": false,
    "modelCategory": "Chevrolet Tracker Automático",
    "title": "Chevrolet Tracker 1.0 LT Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2021,
    "km": 107143,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 77990,
    "fipePrice": 83800,
    "priceVsFipe": "-R$ 5.810 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/153951/9266572/chevrolet-tracker-em-piracicaba-sp-7c2a0adf.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-piracicaba/chevrolet-tracker-1.0-lt-turbo-12v-4p-2021-automatico-preta-RS77990/id-9266572/",
    "dealer": {
      "name": "Melo Automóveis Ltda",
      "city": "Piracicaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo / 1.2 Turbo Flex",
      "power": "116 cv (1.0T) / 133 cv (1.2T)",
      "consumptionCity": "11,2 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,6 km/l (G) / 9,6 km/l (E)",
      "trunk": "393 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "MyLink com Wi-Fi nativo",
        "Câmbio Automático 6 marchas",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 23397,
      "financedAmount": 54593,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1966
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9224346",
    "isTarget": false,
    "modelCategory": "Chevrolet Tracker Automático",
    "title": "Chevrolet Tracker 1.0 LT Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2021,
    "km": 74000,
    "color": "Azul",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 79990,
    "fipePrice": 83800,
    "priceVsFipe": "-R$ 3.810 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1472312/9224346/chevrolet-tracker-em-sao-paulo-sp-104f57e27efb-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/chevrolet-tracker-1.0-lt-turbo-12v-4p-2021-automatico-azul-RS79990/id-9224346/",
    "dealer": {
      "name": "Alfredus Veículos",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo / 1.2 Turbo Flex",
      "power": "116 cv (1.0T) / 133 cv (1.2T)",
      "consumptionCity": "11,2 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,6 km/l (G) / 9,6 km/l (E)",
      "trunk": "393 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "MyLink com Wi-Fi nativo",
        "Câmbio Automático 6 marchas",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 23997,
      "financedAmount": 55993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2016
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9216340",
    "isTarget": false,
    "modelCategory": "Chevrolet Tracker Automático",
    "title": "Chevrolet Tracker 1.0 LT Turbo 12V",
    "badge": "Acima da FIPE",
    "year": 2021,
    "km": 89000,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 86900,
    "fipePrice": 83800,
    "priceVsFipe": "+R$ 3.100 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1055994/9216340/chevrolet-tracker-em-sorocaba-sp-089d7fd4.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/chevrolet-tracker-1.0-lt-turbo-12v-4p-2021-automatico-prata-RS86900/id-9216340/",
    "dealer": {
      "name": "Dias Multimarcas",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo / 1.2 Turbo Flex",
      "power": "116 cv (1.0T) / 133 cv (1.2T)",
      "consumptionCity": "11,2 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,6 km/l (G) / 9,6 km/l (E)",
      "trunk": "393 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "MyLink com Wi-Fi nativo",
        "Câmbio Automático 6 marchas",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 26070,
      "financedAmount": 60830,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2190
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-7552742",
    "isTarget": false,
    "modelCategory": "Hyundai Creta Automático",
    "title": "Hyundai Creta 1.6 Action 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 50700,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 84599,
    "fipePrice": 89180,
    "priceVsFipe": "-R$ 4.581 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/869322/7552742/hyundai-creta-em-sao-paulo-sp-2bf67f87.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/hyundai-creta-1.6-action-16v-4p-2022-automatico-prata-RS84599/id-7552742/",
    "dealer": {
      "name": "Lions Vila Prudente",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo / 1.6 / 2.0 Flex",
      "power": "120 cv (1.0T) a 167 cv (2.0)",
      "consumptionCity": "11,6 km/l (G) / 8,2 km/l (E)",
      "consumptionRoad": "12,5 km/l (G) / 8,9 km/l (E)",
      "trunk": "422 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags",
        "Câmbio Automático 6 marchas",
        "Central Multimídia com Espelhamento",
        "Amplo espaço interno"
      ]
    },
    "financing": {
      "downPayment": 25380,
      "financedAmount": 59219,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2132
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-7825609",
    "isTarget": false,
    "modelCategory": "Hyundai Creta Automático",
    "title": "Hyundai Creta 1.6 Action 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 55146,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 84699,
    "fipePrice": 89180,
    "priceVsFipe": "-R$ 4.481 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/991701/7825609/hyundai-creta-em-sao-paulo-sp-c4d692f6.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/hyundai-creta-1.6-action-16v-4p-2022-automatico-prata-RS84699/id-7825609/",
    "dealer": {
      "name": "Lions Seminovos São Miguel",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo / 1.6 / 2.0 Flex",
      "power": "120 cv (1.0T) a 167 cv (2.0)",
      "consumptionCity": "11,6 km/l (G) / 8,2 km/l (E)",
      "consumptionRoad": "12,5 km/l (G) / 8,9 km/l (E)",
      "trunk": "422 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags",
        "Câmbio Automático 6 marchas",
        "Central Multimídia com Espelhamento",
        "Amplo espaço interno"
      ]
    },
    "financing": {
      "downPayment": 25410,
      "financedAmount": 59289,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2135
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9126350",
    "isTarget": false,
    "modelCategory": "Hyundai Creta Automático",
    "title": "Hyundai Creta 1.6 Action 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 127803,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 86990,
    "fipePrice": 89180,
    "priceVsFipe": "-R$ 2.190 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/250345/9126350/hyundai-creta-em-itapecerica-da-serra-sp-44fab5ab.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-itapecerica-da-serra/hyundai-creta-1.6-action-16v-4p-2022-automatico-prata-RS86990/id-9126350/",
    "dealer": {
      "name": "Automix Veiculos",
      "city": "Itapecerica da Serra",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo / 1.6 / 2.0 Flex",
      "power": "120 cv (1.0T) a 167 cv (2.0)",
      "consumptionCity": "11,6 km/l (G) / 8,2 km/l (E)",
      "consumptionRoad": "12,5 km/l (G) / 8,9 km/l (E)",
      "trunk": "422 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags",
        "Câmbio Automático 6 marchas",
        "Central Multimídia com Espelhamento",
        "Amplo espaço interno"
      ]
    },
    "financing": {
      "downPayment": 26097,
      "financedAmount": 60893,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2193
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9144670",
    "isTarget": false,
    "modelCategory": "Hyundai Creta Automático",
    "title": "Hyundai Creta 1.6 Action 16V",
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 118564,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 93990,
    "fipePrice": 89180,
    "priceVsFipe": "+R$ 4.810 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/678572/9144670/hyundai-creta-em-campinas-sp-98402434.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/hyundai-creta-1.6-action-16v-4p-2022-automatico-prata-RS93990/id-9144670/",
    "dealer": {
      "name": "R7 Motors",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo / 1.6 / 2.0 Flex",
      "power": "120 cv (1.0T) a 167 cv (2.0)",
      "consumptionCity": "11,6 km/l (G) / 8,2 km/l (E)",
      "consumptionRoad": "12,5 km/l (G) / 8,9 km/l (E)",
      "trunk": "422 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags",
        "Câmbio Automático 6 marchas",
        "Central Multimídia com Espelhamento",
        "Amplo espaço interno"
      ]
    },
    "financing": {
      "downPayment": 28197,
      "financedAmount": 65793,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2369
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-7825278",
    "isTarget": false,
    "modelCategory": "Nissan Kicks Automático",
    "title": "Nissan Kicks 1.6 Sense 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 27645,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 85799,
    "fipePrice": 86749,
    "priceVsFipe": "-R$ 950 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/991701/7825278/nissan-kicks-em-sao-paulo-sp-ee5a2690.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/nissan-kicks-1.6-sense-16v-4p-2022-automatico-prata-RS85799/id-7825278/",
    "dealer": {
      "name": "Lions Seminovos São Miguel",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V Flex Aspirado",
      "power": "113 cv (E) / 110 cv (G) • 15,2 kgfm",
      "consumptionCity": "11,4 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,6 km/l (E)",
      "trunk": "432 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio XTRONIC CVT confiável",
        "Bancos Gravidade Zero",
        "6 Airbags",
        "Porta-malas de 432L"
      ]
    },
    "financing": {
      "downPayment": 25740,
      "financedAmount": 60059,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2162
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9097451",
    "isTarget": false,
    "modelCategory": "Nissan Kicks Automático",
    "title": "Nissan Kicks 1.6 Sense 16V",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 68653,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 88299,
    "fipePrice": 99207,
    "priceVsFipe": "-R$ 10.908 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1401726/9097451/nissan-kicks-em-indaiatuba-sp-71f3cd08.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-indaiatuba/nissan-kicks-1.6-sense-16v-4p-2024-automatico-cinza-RS88299/id-9097451/",
    "dealer": {
      "name": "Lions Seminovos Indaiatuba",
      "city": "Indaiatuba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V Flex Aspirado",
      "power": "113 cv (E) / 110 cv (G) • 15,2 kgfm",
      "consumptionCity": "11,4 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,6 km/l (E)",
      "trunk": "432 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio XTRONIC CVT confiável",
        "Bancos Gravidade Zero",
        "6 Airbags",
        "Porta-malas de 432L"
      ]
    },
    "financing": {
      "downPayment": 26490,
      "financedAmount": 61809,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2225
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9209295",
    "isTarget": false,
    "modelCategory": "Nissan Kicks Automático",
    "title": "Nissan Kicks 1.6 Active S 16V",
    "badge": "Preço do anúncio",
    "year": 2024,
    "km": 58000,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 88900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/195516/9209295/nissan-kicks-em-sao-paulo-sp-3c611e22.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/nissan-kicks-1.6-active-s-16v-4p-2024-automatico-outra-RS88900/id-9209295/",
    "dealer": {
      "name": "Sullato Leste Comércio De Veículos Ltda",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V Flex Aspirado",
      "power": "113 cv (E) / 110 cv (G) • 15,2 kgfm",
      "consumptionCity": "11,4 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,6 km/l (E)",
      "trunk": "432 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio XTRONIC CVT confiável",
        "Bancos Gravidade Zero",
        "6 Airbags",
        "Porta-malas de 432L"
      ]
    },
    "financing": {
      "downPayment": 26670,
      "financedAmount": 62230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2241
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-8829143",
    "isTarget": false,
    "modelCategory": "Nissan Kicks Automático",
    "title": "Nissan Kicks 1.6 S 16V",
    "badge": "Preço do anúncio",
    "year": 2022,
    "km": 93000,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89800,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/99328/8829143/nissan-kicks-em-americana-sp-a332eb75.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-americana/nissan-kicks-1.6-s-16v-4p-2022-automatico-outra-RS89800/id-8829143/",
    "dealer": {
      "name": "Strutura Veículos",
      "city": "Americana",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V Flex Aspirado",
      "power": "113 cv (E) / 110 cv (G) • 15,2 kgfm",
      "consumptionCity": "11,4 km/l (G) / 7,8 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,6 km/l (E)",
      "trunk": "432 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio XTRONIC CVT confiável",
        "Bancos Gravidade Zero",
        "6 Airbags",
        "Porta-malas de 432L"
      ]
    },
    "financing": {
      "downPayment": 26940,
      "financedAmount": 62860,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2263
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9148931",
    "isTarget": false,
    "modelCategory": "Jeep Renegade Automático",
    "title": "Jeep Renegade 1.3 Sport T270 Turbo 4x2",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 59000,
    "color": "Branca Metálica",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89780,
    "fipePrice": 92674,
    "priceVsFipe": "-R$ 2.894 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/901583/9148931/jeep-renegade-em-sao-paulo-sp-5a64eb82.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/jeep-renegade-1.3-sport-t270-turbo-4x2-4p-2023-automatico-branca-metalica-RS89780/id-9148931/",
    "dealer": {
      "name": "Prosport Automoveis",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 T270 Turbo Flex / 1.8 Flex",
      "power": "185 cv (T270) / 139 cv (1.8)",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,8 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Suspensão Independente nas 4 Rodas",
        "Freio a disco nas 4 rodas",
        "6 Airbags (T270)",
        "Câmbio Automático 6m"
      ]
    },
    "financing": {
      "downPayment": 26934,
      "financedAmount": 62846,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2263
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9232951",
    "isTarget": false,
    "modelCategory": "Jeep Renegade Automático",
    "title": "Jeep Renegade 1.3 Sport T270 Turbo 4x2",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 87500,
    "color": "Branca",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89900,
    "fipePrice": 92674,
    "priceVsFipe": "-R$ 2.774 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/307534/9232951/jeep-renegade-em-sao-paulo-sp-1a1a2cae962.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/jeep-renegade-1.3-sport-t270-turbo-4x2-4p-2023-automatico-branca-RS89900/id-9232951/",
    "dealer": {
      "name": "Real Car Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 T270 Turbo Flex / 1.8 Flex",
      "power": "185 cv (T270) / 139 cv (1.8)",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,8 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Suspensão Independente nas 4 Rodas",
        "Freio a disco nas 4 rodas",
        "6 Airbags (T270)",
        "Câmbio Automático 6m"
      ]
    },
    "financing": {
      "downPayment": 26970,
      "financedAmount": 62930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2266
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-8945929",
    "isTarget": false,
    "modelCategory": "Jeep Renegade Automático",
    "title": "Jeep Renegade 2.0 Longitude 4x4 Turbo 16V",
    "badge": "Abaixo da FIPE",
    "year": 2021,
    "km": 108220,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89990,
    "fipePrice": 90629,
    "priceVsFipe": "-R$ 639 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/367799/8945929/jeep-renegade-em-presidente-prudente-sp-517d8515.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-presidente-prudente/jeep-renegade-2.0-longitude-4x4-turbo-16v-4p-2021-automatico-cinza-RS89990/id-8945929/",
    "dealer": {
      "name": "Fortcar Veículos E Imóveis",
      "city": "Presidente Prudente",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 T270 Turbo Flex / 1.8 Flex",
      "power": "185 cv (T270) / 139 cv (1.8)",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,8 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Suspensão Independente nas 4 Rodas",
        "Freio a disco nas 4 rodas",
        "6 Airbags (T270)",
        "Câmbio Automático 6m"
      ]
    },
    "financing": {
      "downPayment": 26997,
      "financedAmount": 62993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2268
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9305309",
    "isTarget": false,
    "modelCategory": "CAOA Chery Tiggo 5X Automático",
    "title": "CAOA Chery Tiggo 5X 1.5 T Turbo 16V",
    "badge": "Acima da FIPE",
    "year": 2021,
    "km": 96000,
    "color": "Branca Metálica",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 79900,
    "fipePrice": 78811,
    "priceVsFipe": "+R$ 1.089 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1474457/9305309/caoa-chery-tiggo-5x-em-sao-paulo-sp-ea45408d.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/caoa-chery-tiggo-5x-1.5-t-turbo-16v-2021-automatico-branca-metalica-RS79900/id-9305309/",
    "dealer": {
      "name": "Arena Feiroes Zona Leste",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 Turbo Flex",
      "power": "150 cv (E) / 147 cv (G) • 21,4 kgfm",
      "consumptionCity": "10,0 km/l (G) / 6,9 km/l (E)",
      "consumptionRoad": "11,5 km/l (G) / 8,1 km/l (E)",
      "trunk": "340 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Suspensão traseira independente Multilink",
        "Câmbio CVT 9 marchas",
        "Freio Eletrônico + Auto-Hold",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 23970,
      "financedAmount": 55930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2014
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9237656",
    "isTarget": false,
    "modelCategory": "CAOA Chery Tiggo 5X Automático",
    "title": "CAOA Chery Tiggo 5X 1.5 TXS Turbo 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 90000,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 82997,
    "fipePrice": 87236,
    "priceVsFipe": "-R$ 4.239 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1472359/9237656/caoa-chery-tiggo-5x-em-sorocaba-sp-1a1ac1cf5b6-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/caoa-chery-tiggo-5x-1.5-txs-turbo-16v-2022-automatico-preta-RS82997/id-9237656/",
    "dealer": {
      "name": "Zap Motors",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 Turbo Flex",
      "power": "150 cv (E) / 147 cv (G) • 21,4 kgfm",
      "consumptionCity": "10,0 km/l (G) / 6,9 km/l (E)",
      "consumptionRoad": "11,5 km/l (G) / 8,1 km/l (E)",
      "trunk": "340 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Suspensão traseira independente Multilink",
        "Câmbio CVT 9 marchas",
        "Freio Eletrônico + Auto-Hold",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 24899,
      "financedAmount": 58098,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2092
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9204278",
    "isTarget": false,
    "modelCategory": "Honda HR-V Automático",
    "title": "Honda HR-V 1.8 EXL 16V",
    "badge": "Abaixo da FIPE",
    "year": 2020,
    "km": 100100,
    "color": "Branca Metálica",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 99900,
    "fipePrice": 103171,
    "priceVsFipe": "-R$ 3.271 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/922439/9204278/honda-hr-v-em-sao-paulo-sp-3de01528.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/honda-hr-v-1.8-exl-16v-4p-2020-automatico-branca-metalica-RS99900/id-9204278/",
    "dealer": {
      "name": "Sr Automoveis",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 / 1.8 i-VTEC Flex",
      "power": "126 cv a 140 cv",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,9 km/l (G) / 9,1 km/l (E)",
      "trunk": "437 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio CVT Honda",
        "Sistema Magic Seat",
        "Freio Eletrônico Brake Hold",
        "Alta liquidez de revenda"
      ]
    },
    "financing": {
      "downPayment": 29970,
      "financedAmount": 69930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2518
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-7617870",
    "isTarget": false,
    "modelCategory": "Honda HR-V Automático",
    "title": "Honda HR-V 1.8 Touring Flexone 16V",
    "badge": "Preço do anúncio",
    "year": 2020,
    "km": 17731,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 100899,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/869402/7617870/honda-hr-v-em-sao-paulo-sp-c9f23fbc.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/honda-hr-v-1.8-touring-flexone-16v-4p-2020-automatico-cinza-RS100899/id-7617870/",
    "dealer": {
      "name": "Lions Santo Amaro",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 / 1.8 i-VTEC Flex",
      "power": "126 cv a 140 cv",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,9 km/l (G) / 9,1 km/l (E)",
      "trunk": "437 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio CVT Honda",
        "Sistema Magic Seat",
        "Freio Eletrônico Brake Hold",
        "Alta liquidez de revenda"
      ]
    },
    "financing": {
      "downPayment": 30270,
      "financedAmount": 70629,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2543
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-7826762",
    "isTarget": false,
    "modelCategory": "Peugeot 2008 Automático",
    "title": "Peugeot 2008 1.6 Allure Pack Business",
    "badge": "Preço do anúncio",
    "year": 2022,
    "km": 64812,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 68099,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/991701/7826762/peugeot-2008-em-sao-paulo-sp-ae0ce497.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/peugeot-2008-1.6-allure-pack-business-2022-automatico-prata-RS68099/id-7826762/",
    "dealer": {
      "name": "Lions Seminovos São Miguel",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.6 Flex",
      "power": "130 cv (T200) / 120 cv (1.6)",
      "consumptionCity": "12,3 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,8 km/l (E)",
      "trunk": "374 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "i-Cockpit Peugeot",
        "Câmbio Automático",
        "Multimídia com CarPlay/Android Auto",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 20430,
      "financedAmount": 47669,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1716
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-9319571",
    "isTarget": false,
    "modelCategory": "Peugeot 2008 Automático",
    "title": "Peugeot 2008 1.6 Allure 16V",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 70994,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 72900,
    "fipePrice": 75329,
    "priceVsFipe": "-R$ 2.429 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/626041/9319571/peugeot-2008-em-limeira-sp-7d84916d.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-limeira/peugeot-2008-1.6-allure-16v-4p-2023-automatico-outra-RS72900/id-9319571/",
    "dealer": {
      "name": "Daroz Motors",
      "city": "Limeira",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.6 Flex",
      "power": "130 cv (T200) / 120 cv (1.6)",
      "consumptionCity": "12,3 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,8 km/l (E)",
      "trunk": "374 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "i-Cockpit Peugeot",
        "Câmbio Automático",
        "Multimídia com CarPlay/Android Auto",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 21870,
      "financedAmount": 51030,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1837
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9212361",
    "isTarget": false,
    "modelCategory": "Peugeot 2008 Automático",
    "title": "Peugeot 2008 1.6 Turbo 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 85,
    "color": "Branca",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 75990,
    "fipePrice": 79291,
    "priceVsFipe": "-R$ 3.301 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1444802/9212361/peugeot-2008-em-mairinque-sp-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-mairinque/peugeot-2008-1.6-turbo-16v-4p-2022-automatico-branca-RS75990/id-9212361/",
    "dealer": {
      "name": "Francisco M.",
      "city": "Mairinque",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.6 Flex",
      "power": "130 cv (T200) / 120 cv (1.6)",
      "consumptionCity": "12,3 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,8 km/l (E)",
      "trunk": "374 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "i-Cockpit Peugeot",
        "Câmbio Automático",
        "Multimídia com CarPlay/Android Auto",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 22797,
      "financedAmount": 53193,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1915
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9092539",
    "isTarget": false,
    "modelCategory": "Citroën C4 Cactus Automático",
    "title": "Citroën C4 Cactus 1.6 Feel 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 63263,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 63299,
    "fipePrice": 71887,
    "priceVsFipe": "-R$ 8.588 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/978934/9092539/citroen-c4-cactus-em-campinas-sp-6f78a21e.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/citroen-c4-cactus-1.6-feel-16v-2022-automatico-cinza-RS63299/id-9092539/",
    "dealer": {
      "name": "Lions Campinas",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V VTi / 1.6 THP Turbo Flex",
      "power": "120 cv (1.6) / 173 cv (THP)",
      "consumptionCity": "11,2 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "13,1 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático Aisin 6 marchas",
        "Suspensão super confortável",
        "Multimídia 10\"",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 18990,
      "financedAmount": 44309,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1595
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-8511126",
    "isTarget": false,
    "modelCategory": "Citroën C4 Cactus Automático",
    "title": "Citroën C4 Cactus 1.6 Feel 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 82170,
    "color": "Vermelha",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 66799,
    "fipePrice": 71887,
    "priceVsFipe": "-R$ 5.088 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/869402/8511126/citroen-c4-cactus-em-sao-paulo-sp-1abcdc27.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/citroen-c4-cactus-1.6-feel-16v-2022-automatico-vermelha-RS66799/id-8511126/",
    "dealer": {
      "name": "Lions Santo Amaro",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V VTi / 1.6 THP Turbo Flex",
      "power": "120 cv (1.6) / 173 cv (THP)",
      "consumptionCity": "11,2 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "13,1 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático Aisin 6 marchas",
        "Suspensão super confortável",
        "Multimídia 10\"",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 20040,
      "financedAmount": 46759,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1684
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-8764478",
    "isTarget": false,
    "modelCategory": "Citroën C4 Cactus Automático",
    "title": "Citroën C4 Cactus 1.6 Feel 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 52239,
    "color": "Vermelha",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 66799,
    "fipePrice": 71887,
    "priceVsFipe": "-R$ 5.088 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1322772/8764478/citroen-c4-cactus-em-aruja-sp-3ccf3acf.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-poa/citroen-c4-cactus-1.6-feel-16v-2022-automatico-vermelha-RS66799/id-8764478/",
    "dealer": {
      "name": "Lions Seminovos Poa",
      "city": "Poá",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.6 16V VTi / 1.6 THP Turbo Flex",
      "power": "120 cv (1.6) / 173 cv (THP)",
      "consumptionCity": "11,2 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "13,1 km/l (G) / 9,1 km/l (E)",
      "trunk": "320 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático Aisin 6 marchas",
        "Suspensão super confortável",
        "Multimídia 10\"",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 20040,
      "financedAmount": 46759,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1684
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-9304012",
    "isTarget": false,
    "modelCategory": "Citroën Basalt Automático",
    "title": "Citroën Basalt 1.0 Dark Edition 200 Turbo",
    "badge": "Abaixo da FIPE",
    "year": 2026,
    "km": 8024,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 99800,
    "fipePrice": 102223,
    "priceVsFipe": "-R$ 2.423 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/173049/9304012/citroen-basalt-em-sao-paulo-sp-99e45312.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/citroen-basalt-1.0-dark-edition-200-turbo-4p-2026-automatico-cinza-RS99800/id-9304012/",
    "dealer": {
      "name": "Ag Pickups",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex / 1.0 Firefly",
      "power": "130 cv (T200) / 75 cv (1.0)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,6 km/l (E)",
      "trunk": "490 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas de 490L",
        "Câmbio Automático CVT (T200)",
        "Central Multimídia 10\"",
        "Câmera de Ré"
      ]
    },
    "financing": {
      "downPayment": 29940,
      "financedAmount": 69860,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2515
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9271312",
    "isTarget": false,
    "modelCategory": "Volkswagen Polo Automático",
    "title": "Volkswagen Polo 1.0 TSI Highline 12V",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 57038,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 92900,
    "fipePrice": 93551,
    "priceVsFipe": "-R$ 651 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/922439/9271312/volkswagen-polo-em-sao-paulo-sp-3fbc9254.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/volkswagen-polo-1.0-tsi-highline-12v-4p-2024-automatico-preta-RS92900/id-9271312/",
    "dealer": {
      "name": "Sr Automoveis",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 170 TSI / 200 TSI Turbo Flex",
      "power": "116 cv (170 TSI) / 128 cv (200 TSI)",
      "consumptionCity": "12,5 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,3 km/l (G) / 10,8 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático 6 marchas",
        "Plataforma MQB",
        "Faróis em LED",
        "VW Play"
      ]
    },
    "financing": {
      "downPayment": 27870,
      "financedAmount": 65030,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2341
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9319769",
    "isTarget": false,
    "modelCategory": "Chevrolet Onix Automático",
    "title": "Chevrolet Onix 1.0 Sedan Plus LT Turbo 12V",
    "badge": "Acima da FIPE",
    "year": 2021,
    "km": 113000,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 65990,
    "fipePrice": 64021,
    "priceVsFipe": "+R$ 1.969 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/95643/9319769/chevrolet-onix-em-campinas-sp-13b80eb1.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/chevrolet-onix-1.0-sedan-plus-lt-turbo-12v-4p-2021-automatico-preta-RS65990/id-9319769/",
    "dealer": {
      "name": "Fator Veiculos",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo Flex (3 cilindros)",
      "power": "116 cv (E/G) • 16,8 kgfm",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,7 km/l (E)",
      "trunk": "303 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "Câmbio Automático 6 marchas",
        "MyLink 8\" + OnStar",
        "Ótimo consumo rodoviário"
      ]
    },
    "financing": {
      "downPayment": 19797,
      "financedAmount": 46193,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1663
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-9005114",
    "isTarget": false,
    "modelCategory": "Hyundai HB20 Automático",
    "title": "Hyundai HB20 1.0 Comfort Turbo 12V",
    "badge": "Acima da FIPE",
    "year": 2023,
    "km": 37000,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 82980,
    "fipePrice": 77267,
    "priceVsFipe": "+R$ 5.713 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/993056/9005114/hyundai-hb20-em-sao-paulo-sp-1041a434c5ad-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/hyundai-hb20-1.0-comfort-turbo-12v-4p-2023-automatico-prata-RS82980/id-9005114/",
    "dealer": {
      "name": "Auto Vyper",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo Flex",
      "power": "120 cv (E/G) • 17,5 kgfm",
      "consumptionCity": "12,2 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,3 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "Câmbio Automático 6 marchas",
        "Central Multimídia 8\"",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 24894,
      "financedAmount": 58086,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2091
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9310632",
    "isTarget": false,
    "modelCategory": "Hyundai HB20 Automático",
    "title": "Hyundai HB20 1.0 Platinum Turbo 12V",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 4875,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 114090,
    "fipePrice": 105815,
    "priceVsFipe": "+R$ 8.275 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/86997/9310632/hyundai-hb20-em-bauru-sp-87029056.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-bauru/hyundai-hb20-1.0-platinum-turbo-12v-4p-2026-automatico-cinza-RS114090/id-9310632/",
    "dealer": {
      "name": "Localiza Seminovos Bauru",
      "city": "Bauru",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo Flex",
      "power": "120 cv (E/G) • 17,5 kgfm",
      "consumptionCity": "12,2 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,3 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "Câmbio Automático 6 marchas",
        "Central Multimídia 8\"",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 34227,
      "financedAmount": 79863,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2876
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-8803967",
    "isTarget": false,
    "modelCategory": "Toyota Yaris Automático",
    "title": "Toyota Yaris 1.5 XL 16V",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 60000,
    "color": "Branca Metálica",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 69900,
    "fipePrice": 81770,
    "priceVsFipe": "-R$ 11.870 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1327952/8803967/toyota-yaris-em-sao-paulo-sp-c10b67dc.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/toyota-yaris-1.5-xl-16v-4p-2023-automatico-branca-metalica-RS69900/id-8803967/",
    "dealer": {
      "name": "New Prime Autos",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 Dual VVT-i Flex",
      "power": "110 cv (E) / 105 cv (G) • 14,9 kgfm",
      "consumptionCity": "12,2 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,8 km/l (E)",
      "trunk": "310 Litros (Hatch) / 473L (Sedan)",
      "warranty": "Consultar garantia Toyota no anúncio",
      "features": [
        "Confiabilidade mecânica Toyota",
        "Câmbio CVT 7 marchas",
        "7 Airbags (2023+)",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 20970,
      "financedAmount": 48930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1762
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-9316839",
    "isTarget": false,
    "modelCategory": "Toyota Yaris Automático",
    "title": "Toyota Yaris 1.5 XL 16V",
    "badge": "Preço do anúncio",
    "year": 2022,
    "km": 103276,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 78900,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87813/9316839/toyota-yaris-em-campinas-sp-8a376b5a.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/toyota-yaris-1.5-xl-16v-4p-2022-automatico-cinza-RS78900/id-9316839/",
    "dealer": {
      "name": "Classificarros",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 Dual VVT-i Flex",
      "power": "110 cv (E) / 105 cv (G) • 14,9 kgfm",
      "consumptionCity": "12,2 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,8 km/l (E)",
      "trunk": "310 Litros (Hatch) / 473L (Sedan)",
      "warranty": "Consultar garantia Toyota no anúncio",
      "features": [
        "Confiabilidade mecânica Toyota",
        "Câmbio CVT 7 marchas",
        "7 Airbags (2023+)",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 23670,
      "financedAmount": 55230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1989
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9314411",
    "isTarget": false,
    "modelCategory": "Toyota Yaris Automático",
    "title": "Toyota Yaris 1.5 Sedan XL Plus Tech Multidrive 16V",
    "badge": "Preço do anúncio",
    "year": 2023,
    "km": 89000,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 81990,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/272239/9314411/toyota-yaris-em-campinas-sp-bd722744.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/toyota-yaris-1.5-sedan-xl-plus-tech-multidrive-16v-4p-2023-automatico-cinza-RS81990/id-9314411/",
    "dealer": {
      "name": "Paineiras Motors",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 Dual VVT-i Flex",
      "power": "110 cv (E) / 105 cv (G) • 14,9 kgfm",
      "consumptionCity": "12,2 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,8 km/l (E)",
      "trunk": "310 Litros (Hatch) / 473L (Sedan)",
      "warranty": "Consultar garantia Toyota no anúncio",
      "features": [
        "Confiabilidade mecânica Toyota",
        "Câmbio CVT 7 marchas",
        "7 Airbags (2023+)",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 24597,
      "financedAmount": 57393,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2066
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9306412",
    "isTarget": false,
    "modelCategory": "Honda City Automático",
    "title": "Honda City 1.5 LX Hatchback 16V",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 40000,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 87997,
    "fipePrice": 102892,
    "priceVsFipe": "-R$ 14.895 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1472359/9306412/honda-city-em-sorocaba-sp-10563b983e73-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/honda-city-1.5-lx-hatchback-16v-4p-2025-automatico-preta-RS87997/id-9306412/",
    "dealer": {
      "name": "Zap Motors",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 DI i-VTEC Flex",
      "power": "126 cv (E/G) • 15,8 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,1 km/l (E)",
      "consumptionRoad": "15,2 km/l (G) / 10,5 km/l (E)",
      "trunk": "268L (Hatch) / 519L (Sedan)",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio CVT Honda",
        "6 Airbags",
        "Consumo excelente",
        "Acabamento refinado"
      ]
    },
    "financing": {
      "downPayment": 26399,
      "financedAmount": 61598,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2218
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-8975865",
    "isTarget": false,
    "modelCategory": "Honda City Automático",
    "title": "Honda City 1.5 EXL 16V",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 87000,
    "color": "Branca Pérola",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89900,
    "fipePrice": 98863,
    "priceVsFipe": "-R$ 8.963 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/871739/8975865/honda-city-em-ribeirao-preto-sp-103fdecf7baf-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-ribeirao-preto/honda-city-1.5-exl-16v-4p-2023-automatico-branca-perola-RS89900/id-8975865/",
    "dealer": {
      "name": "Stock Veiculos",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 DI i-VTEC Flex",
      "power": "126 cv (E/G) • 15,8 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,1 km/l (E)",
      "consumptionRoad": "15,2 km/l (G) / 10,5 km/l (E)",
      "trunk": "268L (Hatch) / 519L (Sedan)",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio CVT Honda",
        "6 Airbags",
        "Consumo excelente",
        "Acabamento refinado"
      ]
    },
    "financing": {
      "downPayment": 26970,
      "financedAmount": 62930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2266
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-8723999",
    "isTarget": false,
    "modelCategory": "Peugeot 208 Automático",
    "title": "Peugeot 208 1.6 Active 16V",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 41333,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 63599,
    "fipePrice": 68067,
    "priceVsFipe": "-R$ 4.468 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/991701/8723999/peugeot-208-em-sao-paulo-sp-9e047f33.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/peugeot-208-1.6-active-16v-4p-2023-automatico-prata-RS63599/id-8723999/",
    "dealer": {
      "name": "Lions Seminovos São Miguel",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.6 Flex",
      "power": "130 cv (T200) / 120 cv (1.6)",
      "consumptionCity": "12,5 km/l (G) / 8,8 km/l (E)",
      "consumptionRoad": "14,1 km/l (G) / 10,0 km/l (E)",
      "trunk": "265 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "i-Cockpit 3D",
        "Faróis DRL Dente de Sabre",
        "Central Multimídia 10.3\"",
        "Câmbio Automático"
      ]
    },
    "financing": {
      "downPayment": 19080,
      "financedAmount": 44519,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1603
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-9088094",
    "isTarget": false,
    "modelCategory": "Peugeot 208 Automático",
    "title": "Peugeot 208 1.6 Active 16V",
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 53221,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 69990,
    "fipePrice": 65950,
    "priceVsFipe": "+R$ 4.040 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/801141/9088094/peugeot-208-em-sao-paulo-sp-bd25fd7f.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/peugeot-208-1.6-active-16v-4p-2022-automatico-preta-RS69990/id-9088094/",
    "dealer": {
      "name": "Opçao Car",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.6 Flex",
      "power": "130 cv (T200) / 120 cv (1.6)",
      "consumptionCity": "12,5 km/l (G) / 8,8 km/l (E)",
      "consumptionRoad": "14,1 km/l (G) / 10,0 km/l (E)",
      "trunk": "265 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "i-Cockpit 3D",
        "Faróis DRL Dente de Sabre",
        "Central Multimídia 10.3\"",
        "Câmbio Automático"
      ]
    },
    "financing": {
      "downPayment": 20997,
      "financedAmount": 48993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1764
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "70k"
  },
  {
    "id": "cnm-9196862",
    "isTarget": false,
    "modelCategory": "Fiat Argo Automático",
    "title": "Fiat Argo 1.3 Drive 8V",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 54251,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 78900,
    "fipePrice": 79434,
    "priceVsFipe": "-R$ 534 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87813/9196862/fiat-argo-em-campinas-sp-6aaa5a2a.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/fiat-argo-1.3-drive-8v-4p-2024-automatico-preta-RS78900/id-9196862/",
    "dealer": {
      "name": "Classificarros",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex 8V",
      "power": "107 cv (E) / 98 cv (G) • 13,7 kgfm",
      "consumptionCity": "12,6 km/l (G) / 9,1 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 10,1 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT (7 marchas)",
        "Central Multimídia Uconnect",
        "Manutenção econômica",
        "Direção Elétrica"
      ]
    },
    "financing": {
      "downPayment": 23670,
      "financedAmount": 55230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1989
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-8727340",
    "isTarget": false,
    "modelCategory": "Fiat Cronos Automático",
    "title": "Fiat Cronos 1.3 Drive 8V",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 48270,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 70299,
    "fipePrice": 72599,
    "priceVsFipe": "-R$ 2.300 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1306833/8727340/fiat-cronos-em-limeira-sp-e7870406.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-limeira/fiat-cronos-1.3-drive-8v-2023-automatico-preta-RS70299/id-8727340/",
    "dealer": {
      "name": "Lions Seminovos Limeira",
      "city": "Limeira",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex 8V",
      "power": "107 cv (E) / 98 cv (G) • 13,7 kgfm",
      "consumptionCity": "13,0 km/l (G) / 9,3 km/l (E)",
      "consumptionRoad": "14,9 km/l (G) / 10,8 km/l (E)",
      "trunk": "525 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 525L",
        "Câmbio Automático CVT",
        "Central Multimídia 7\"",
        "Baixo custo de manutenção"
      ]
    },
    "financing": {
      "downPayment": 21090,
      "financedAmount": 49209,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1772
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9323173",
    "isTarget": false,
    "modelCategory": "Sugestão: 100% Elétrico",
    "title": "GWM Ora 03 Skin Elétrico",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 26848,
    "color": "Preta",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 124900,
    "fipePrice": 116749,
    "priceVsFipe": "+R$ 8.151 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/993908/9323173/gwm-ora-em-jundiai-sp-4240ebb9.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-jundiai/gwm-ora-03-skin-eletrico-2024-automatico-preta-RS124900/id-9323173/",
    "dealer": {
      "name": "Martini Motors",
      "city": "Jundiaí",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 126 kW (Bateria 48 a 63 kWh)",
      "power": "171 cv • 25,5 kgfm",
      "range": "232 km a 319 km (PBEV)",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 10-80% em ~30 min",
      "trunk": "228 Litros",
      "warranty": "Garantia de bateria GWM (consultar anúncio)",
      "features": [
        "100% Elétrico de 171 cv",
        "7 Airbags + ADAS Nível 2",
        "Câmera 360°",
        "Isenção de Rodízio SP"
      ]
    },
    "financing": {
      "downPayment": 37470,
      "financedAmount": 87430,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3148
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "140k"
  },
  {
    "id": "cnm-9167745",
    "isTarget": false,
    "modelCategory": "Sugestão: 100% Elétrico",
    "title": "GWM Ora 03 GT Elétrico",
    "badge": "Abaixo da FIPE",
    "year": 2024,
    "km": 96000,
    "color": "Cinza",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 127990,
    "fipePrice": 137303,
    "priceVsFipe": "-R$ 9.313 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/830106/9167745/gwm-ora-em-campinas-sp-fd8b008f.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/gwm-ora-03-gt-eletrico-2024-automatico-cinza-RS127990/id-9167745/",
    "dealer": {
      "name": "Personalitte Veiculos",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 126 kW (Bateria 48 a 63 kWh)",
      "power": "171 cv • 25,5 kgfm",
      "range": "232 km a 319 km (PBEV)",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 10-80% em ~30 min",
      "trunk": "228 Litros",
      "warranty": "Garantia de bateria GWM (consultar anúncio)",
      "features": [
        "100% Elétrico de 171 cv",
        "7 Airbags + ADAS Nível 2",
        "Câmera 360°",
        "Isenção de Rodízio SP"
      ]
    },
    "financing": {
      "downPayment": 38397,
      "financedAmount": 89593,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3226
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "140k"
  },
  {
    "id": "cnm-9265024",
    "isTarget": true,
    "modelCategory": "BYD Dolphin Mini",
    "title": "BYD Dolphin Mini GS Elétrico",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 60557,
    "color": "Preta",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 95990,
    "fipePrice": 101757,
    "priceVsFipe": "-R$ 5.767 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87836/9265024/byd-dolphin-mini-em-campinas-sp-c58c4b24.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/byd-dolphin-mini-gs-eletrico-2025-automatico-preta-RS95990/id-9265024/",
    "dealer": {
      "name": "Iguatemi Automóveis",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico 55 kW (Bateria Blade 38 kWh)",
      "power": "75 cv • 13,8 kgfm",
      "range": "280 km (PBEV) / ~340 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC 30-80% em ~30 min",
      "trunk": "230 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 10.1\"",
        "6 Airbags",
        "Carregador por Indução"
      ]
    },
    "financing": {
      "downPayment": 28797,
      "financedAmount": 67193,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2419
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9134809",
    "isTarget": false,
    "modelCategory": "Volkswagen Polo Automático",
    "title": "Volkswagen Polo 1.0 TSI Highline 12V",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 92275,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89800,
    "fipePrice": 90045,
    "priceVsFipe": "-R$ 245 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/91982/9134809/volkswagen-polo-em-sorocaba-sp-aec4bf47.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/volkswagen-polo-1.0-tsi-highline-12v-4p-2023-automatico-prata-RS89800/id-9134809/",
    "dealer": {
      "name": "Silverio Multimarcas",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 170 TSI / 200 TSI Turbo Flex",
      "power": "116 cv (170 TSI) / 128 cv (200 TSI)",
      "consumptionCity": "12,5 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,3 km/l (G) / 10,8 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático 6 marchas",
        "Plataforma MQB",
        "Faróis em LED",
        "VW Play"
      ]
    },
    "financing": {
      "downPayment": 26940,
      "financedAmount": 62860,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2263
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9064792",
    "isTarget": false,
    "modelCategory": "Honda City Automático",
    "title": "Honda City 1.5 EX 16V",
    "badge": "Acima da FIPE",
    "year": 2021,
    "km": 92842,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 88900,
    "fipePrice": 86079,
    "priceVsFipe": "+R$ 2.821 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/45776/9064792/honda-city-em-campinas-sp-75fa9a7f.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/honda-city-1.5-ex-16v-4p-2021-automatico-outra-RS88900/id-9064792/",
    "dealer": {
      "name": "Debroi Veiculos",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 DI i-VTEC Flex",
      "power": "126 cv (E/G) • 15,8 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,1 km/l (E)",
      "consumptionRoad": "15,2 km/l (G) / 10,5 km/l (E)",
      "trunk": "268L (Hatch) / 519L (Sedan)",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio CVT Honda",
        "6 Airbags",
        "Consumo excelente",
        "Acabamento refinado"
      ]
    },
    "financing": {
      "downPayment": 26670,
      "financedAmount": 62230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2241
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9298050",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse 1.0 Impetus CVT 200 Turbo",
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 42762,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 91900,
    "fipePrice": 91324,
    "priceVsFipe": "+R$ 576 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1433660/9298050/fiat-pulse-em-sao-paulo-sp-013f77c1.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-pulse-1.0-impetus-cvt-200-turbo-4p-2022-automatico-cinza-RS91900/id-9298050/",
    "dealer": {
      "name": "Diretocar",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
      "power": "107 cv a 130 cv",
      "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT",
        "Central Multimídia Uconnect",
        "Faróis em LED",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 27570,
      "financedAmount": 64330,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2316
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9323458",
    "isTarget": false,
    "modelCategory": "Peugeot 208 Automático",
    "title": "Peugeot 208 1.6 Active 16V",
    "badge": "Acima da FIPE",
    "year": 2023,
    "km": 62000,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 71800,
    "fipePrice": 68067,
    "priceVsFipe": "+R$ 3.733 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/634637/9323458/peugeot-208-em-sao-paulo-sp-b4a110b5.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/peugeot-208-1.6-active-16v-4p-2023-automatico-preta-RS71800/id-9323458/",
    "dealer": {
      "name": "Groot Motors",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.6 Flex",
      "power": "130 cv (T200) / 120 cv (1.6)",
      "consumptionCity": "12,5 km/l (G) / 8,8 km/l (E)",
      "consumptionRoad": "14,1 km/l (G) / 10,0 km/l (E)",
      "trunk": "265 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "i-Cockpit 3D",
        "Faróis DRL Dente de Sabre",
        "Central Multimídia 10.3\"",
        "Câmbio Automático"
      ]
    },
    "financing": {
      "downPayment": 21540,
      "financedAmount": 50260,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1810
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9197753",
    "isTarget": false,
    "modelCategory": "Fiat Fastback Automático",
    "title": "Fiat Fastback 1.0 CVT Impetus 200 Turbo",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 55000,
    "color": "Preta",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático CVT",
    "price": 97800,
    "fipePrice": 102177,
    "priceVsFipe": "-R$ 4.377 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1461156/9197753/fiat-fastback-em-sao-paulo-sp-1801b961.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-fastback-1.0-cvt-impetus-200-turbo-4p-2023-automatico-preta-RS97800/id-9197753/",
    "dealer": {
      "name": "Lg Car Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Turbo 270 Flex",
      "power": "130 cv (T200) / 185 cv (T270)",
      "consumptionCity": "11,9 km/l (G) / 8,4 km/l (E)",
      "consumptionRoad": "14,6 km/l (G) / 10,2 km/l (E)",
      "trunk": "516 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 516L",
        "Faróis Full LED",
        "Freio de Mão Eletrônico Auto-Hold",
        "Central Multimídia Uconnect"
      ]
    },
    "financing": {
      "downPayment": 29340,
      "financedAmount": 68460,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2465
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9276213",
    "isTarget": false,
    "modelCategory": "Volkswagen T-Cross Automático",
    "title": "Volkswagen T-Cross 1.4 TSI Highline 250 16V",
    "badge": "Acima da FIPE",
    "year": 2021,
    "km": 80000,
    "color": "Branca",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 109990,
    "fipePrice": 104530,
    "priceVsFipe": "+R$ 5.460 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1480574/9276213/volkswagen-t-cross-em-osasco-sp-1053ee58297d-00.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-osasco/volkswagen-t-cross-1.4-tsi-highline-250-16v-4p-2021-automatico-branca-RS109990/id-9276213/",
    "dealer": {
      "name": "Willian Gonçalo De Oliveira",
      "city": "Osasco",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI / 1.4 250 TSI Flex",
      "power": "128 cv (200 TSI) / 150 cv (250 TSI)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,0 km/l (E)",
      "trunk": "373 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags (5 estrelas Latin NCAP)",
        "Câmbio Automático 6 marchas",
        "VW Play",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 32997,
      "financedAmount": 76993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2772
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-9332444",
    "isTarget": false,
    "modelCategory": "Citroën Basalt Automático",
    "title": "Citroën Basalt 1.0 Dark Edition 200 Turbo",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 44514,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 104490,
    "fipePrice": 102223,
    "priceVsFipe": "+R$ 2.267 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1417081/9332444/citroen-basalt-em-sao-paulo-sp-707fa2ce.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/citroen-basalt-1.0-dark-edition-200-turbo-4p-2026-automatico-cinza-RS104490/id-9332444/",
    "dealer": {
      "name": "Lj  Sn Interlagos",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex / 1.0 Firefly",
      "power": "130 cv (T200) / 75 cv (1.0)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,6 km/l (E)",
      "trunk": "490 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas de 490L",
        "Câmbio Automático CVT (T200)",
        "Central Multimídia 10\"",
        "Câmera de Ré"
      ]
    },
    "financing": {
      "downPayment": 31347,
      "financedAmount": 73143,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2634
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-9196115",
    "isTarget": false,
    "modelCategory": "Renault Kardian Automático",
    "title": "Renault Kardian 1.0 Evolution Turbo 12V",
    "badge": "Acima da FIPE",
    "year": 2025,
    "km": 21500,
    "color": "Laranja",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89800,
    "fipePrice": 87313,
    "priceVsFipe": "+R$ 2.487 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/656054/9196115/renault-kardian-em-guarulhos-sp-104cf07e3b22.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-guarulhos/renault-kardian-1.0-evolution-turbo-12v-4p-2025-automatico-laranja-RS89800/id-9196115/",
    "dealer": {
      "name": "Valcar Multimarcas",
      "city": "Guarulhos",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TCe Turbo Flex (3 cilindros)",
      "power": "125 cv (E) / 120 cv (G) • 22,4 kgfm",
      "consumptionCity": "13,1 km/l (G) / 9,0 km/l (E)",
      "consumptionRoad": "13,9 km/l (G) / 9,7 km/l (E)",
      "trunk": "358 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático EDC 6 marchas",
        "6 Airbags",
        "Painel Digital 7\"",
        "Freio de Estacionamento Eletrônico (versões topo)"
      ]
    },
    "financing": {
      "downPayment": 26940,
      "financedAmount": 62860,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2263
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9154699",
    "isTarget": true,
    "modelCategory": "Fiat Pulse Automático",
    "title": "Fiat Pulse 1.0 Drive 200 Turbo",
    "badge": "Acima da FIPE",
    "year": 2022,
    "km": 57856,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 84900,
    "fipePrice": 82062,
    "priceVsFipe": "+R$ 2.838 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/579608/9154699/fiat-pulse-em-sao-paulo-sp-ca34a38f.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-pulse-1.0-drive-200-turbo-4p-2022-automatico-cinza-RS84900/id-9154699/",
    "dealer": {
      "name": "Fsd Flavio Safra Doria Automoveis",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 / 1.3 Firefly Flex",
      "power": "107 cv a 130 cv",
      "consumptionCity": "12,1 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,4 km/l (G) / 10,3 km/l (E)",
      "trunk": "370 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático CVT",
        "Central Multimídia Uconnect",
        "Faróis em LED",
        "Controle de Estabilidade e Tração (TC+)"
      ]
    },
    "financing": {
      "downPayment": 25470,
      "financedAmount": 59430,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2140
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9000081",
    "isTarget": true,
    "modelCategory": "BYD Dolphin EV",
    "title": "BYD Dolphin EV GS Elétrico",
    "badge": "Abaixo da FIPE",
    "year": 2027,
    "km": 400,
    "color": "Outra",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 119990,
    "fipePrice": 129837,
    "priceVsFipe": "-R$ 9.847 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/830106/9000081/byd-dolphin-em-campinas-sp-27152ded.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-campinas/byd-dolphin-ev-gs-eletrico-2027-automatico-outra-RS119990/id-9000081/",
    "dealer": {
      "name": "Personalitte Veiculos",
      "city": "Campinas",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico (Bateria Blade 44,9 kWh)",
      "power": "95 cv • 18,3 kgfm",
      "range": "291 km (PBEV) / ~360 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC",
      "trunk": "250 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 12.8\"",
        "Câmera 360°",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 35997,
      "financedAmount": 83993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3024
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9320744",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera Automático",
    "title": "Volkswagen Tera 1.0 TSI High 170 12V",
    "badge": "Abaixo da FIPE",
    "year": 2026,
    "km": 40000,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 109790,
    "fipePrice": 124644,
    "priceVsFipe": "-R$ 14.854 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/188622/9320744/volkswagen-tera-em-sao-paulo-sp-a6824750.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/volkswagen-tera-1.0-tsi-high-170-12v-4p-2026-automatico-cinza-RS109790/id-9320744/",
    "dealer": {
      "name": "Racing Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 32937,
      "financedAmount": 76853,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2767
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9332079",
    "isTarget": false,
    "modelCategory": "Volkswagen T-Cross Automático",
    "title": "Volkswagen T-Cross 1.0 TSI Sense 200",
    "badge": "Abaixo da FIPE",
    "year": 2023,
    "km": 82238,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89900,
    "fipePrice": 90563,
    "priceVsFipe": "-R$ 663 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/109826/9332079/volkswagen-t-cross-em-sorocaba-sp-d133dfea.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/volkswagen-t-cross-1.0-tsi-sense-200-4p-2023-automatico-outra-RS89900/id-9332079/",
    "dealer": {
      "name": "Auto Claro Multimarcas",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 200 TSI / 1.4 250 TSI Flex",
      "power": "128 cv (200 TSI) / 150 cv (250 TSI)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,0 km/l (E)",
      "trunk": "373 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags (5 estrelas Latin NCAP)",
        "Câmbio Automático 6 marchas",
        "VW Play",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 26970,
      "financedAmount": 62930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2266
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9330037",
    "isTarget": false,
    "modelCategory": "CAOA Chery Tiggo 5X Automático",
    "title": "CAOA Chery Tiggo 5X 1.5 TXS Turbo 16V",
    "badge": "Abaixo da FIPE",
    "year": 2022,
    "km": 117522,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 79990,
    "fipePrice": 87236,
    "priceVsFipe": "-R$ 7.246 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/919737/9330037/caoa-chery-tiggo-5x-em-ribeirao-preto-sp-d6e30629.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-ribeirao-preto/caoa-chery-tiggo-5x-1.5-txs-turbo-16v-2022-automatico-cinza-RS79990/id-9330037/",
    "dealer": {
      "name": "Savinho Motors",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 Turbo Flex",
      "power": "150 cv (E) / 147 cv (G) • 21,4 kgfm",
      "consumptionCity": "10,0 km/l (G) / 6,9 km/l (E)",
      "consumptionRoad": "11,5 km/l (G) / 8,1 km/l (E)",
      "trunk": "340 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Suspensão traseira independente Multilink",
        "Câmbio CVT 9 marchas",
        "Freio Eletrônico + Auto-Hold",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 23997,
      "financedAmount": 55993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2016
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  },
  {
    "id": "cnm-9206256",
    "isTarget": false,
    "modelCategory": "Honda HR-V Automático",
    "title": "Honda HR-V 1.8 EX 16V",
    "badge": "Acima da FIPE",
    "year": 2021,
    "km": 60840,
    "color": "Azul",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 109990,
    "fipePrice": 107022,
    "priceVsFipe": "+R$ 2.968 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/367799/9206256/honda-hr-v-em-presidente-prudente-sp-49cefec1.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-presidente-prudente/honda-hr-v-1.8-ex-16v-4p-2021-automatico-azul-RS109990/id-9206256/",
    "dealer": {
      "name": "Fortcar Veículos E Imóveis",
      "city": "Presidente Prudente",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.5 / 1.8 i-VTEC Flex",
      "power": "126 cv a 140 cv",
      "consumptionCity": "11,0 km/l (G) / 7,7 km/l (E)",
      "consumptionRoad": "12,9 km/l (G) / 9,1 km/l (E)",
      "trunk": "437 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio CVT Honda",
        "Sistema Magic Seat",
        "Freio Eletrônico Brake Hold",
        "Alta liquidez de revenda"
      ]
    },
    "financing": {
      "downPayment": 32997,
      "financedAmount": 76993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2772
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-9123711",
    "isTarget": false,
    "modelCategory": "Chevrolet Onix Automático",
    "title": "Chevrolet Onix 1.0 Hatch LTZ Turbo 12V",
    "badge": "Abaixo da FIPE",
    "year": 2025,
    "km": 52390,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 85890,
    "fipePrice": 90296,
    "priceVsFipe": "-R$ 4.406 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/407488/9123711/chevrolet-onix-em-ribeirao-preto-sp-0208e0d6.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-ribeirao-preto/chevrolet-onix-1.0-hatch-ltz-turbo-12v-4p-2025-automatico-outra-RS85890/id-9123711/",
    "dealer": {
      "name": "Unidas Seminovos Ribeirao Preto",
      "city": "Ribeirão Preto",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo Flex (3 cilindros)",
      "power": "116 cv (E/G) • 16,8 kgfm",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,7 km/l (E)",
      "trunk": "303 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "Câmbio Automático 6 marchas",
        "MyLink 8\" + OnStar",
        "Ótimo consumo rodoviário"
      ]
    },
    "financing": {
      "downPayment": 25767,
      "financedAmount": 60123,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2165
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9332270",
    "isTarget": false,
    "modelCategory": "Fiat Cronos Automático",
    "title": "Fiat Cronos 1.3 Firefly Drive",
    "badge": "Preço do anúncio",
    "year": 2025,
    "km": 50151,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 87680,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/411570/9332270/fiat-cronos-em-sorocaba-sp-db85e45c.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/fiat-cronos-1.3-firefly-drive-4p-2025-automatico-prata-RS87680/id-9332270/",
    "dealer": {
      "name": "Unidas Seminovos Sorocaba",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex 8V",
      "power": "107 cv (E) / 98 cv (G) • 13,7 kgfm",
      "consumptionCity": "13,0 km/l (G) / 9,3 km/l (E)",
      "consumptionRoad": "14,9 km/l (G) / 10,8 km/l (E)",
      "trunk": "525 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 525L",
        "Câmbio Automático CVT",
        "Central Multimídia 7\"",
        "Baixo custo de manutenção"
      ]
    },
    "financing": {
      "downPayment": 26304,
      "financedAmount": 61376,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2210
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "fiat-argo-x-drive-10",
    "isTarget": true,
    "modelCategory": "Fiat Argo X",
    "title": "Fiat Argo X Drive 1.0 Firefly MT (Lançamento)",
    "badge": "Lançamento Oficial",
    "year": 2027,
    "km": 0,
    "color": "Sob consulta (0 km)",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Manual 5 marchas",
    "price": 89990,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.fiat.com.br/content/dam/fiat/argo-x/masterhead-fiat-argo-x-desk.webp",
    "listingUrl": "https://www.fiat.com.br/carros/argo-x.html",
    "listingStatus": "estoque",
    "listingNote": "Pré-venda oficial Fiat Brasil (lote promocional a partir de R$ 89.990; tabela regular R$ 92.990).",
    "dealer": {
      "name": "Fiat Brasil — Lançamento Oficial (SP)",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Rede de Concessionárias SP",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Firefly Flex (3 cilindros)",
      "power": "75 cv (E) / 71 cv (G) • 10,7 kgfm",
      "consumptionCity": "14,2 km/l (G) / 9,8 km/l (E)",
      "consumptionRoad": "14,7 km/l (G) / 10,4 km/l (E)",
      "trunk": "357 Litros",
      "warranty": "Garantia oficial de fábrica Fiat Brasil",
      "features": [
        "6 Airbags de série",
        "Pacote ADAS (Frenagem Autônoma + Alerta de Faixa)",
        "Painel Digital 10,25\" + Multimídia 10,25\" Sem Fio",
        "Assinatura Pixel LED em X",
        "Plataforma CMP-EVO (Vão livre 187 mm)",
        "Piloto Automático e Limitador de Velocidade"
      ]
    },
    "financing": {
      "downPayment": 26997,
      "financedAmount": 62993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2268
    },
    "cautelarStatus": "",
    "tags": [
      "Lançamento 2026/2027",
      "0 km",
      "ADAS de série",
      "6 Airbags"
    ],
    "portal": "Fiat Oficial",
    "priceTier": null,
    "verifiedAt": "2026-12-16",
    "notes": "Preço promocional de lançamento do 1º lote na pré-venda oficial Fiat Brasil (tabela regular R$ 92.990)."
  },
  {
    "id": "fiat-argo-x-audace-10",
    "isTarget": true,
    "modelCategory": "Fiat Argo X",
    "title": "Fiat Argo X Audace 1.0 Firefly MT (Full LED)",
    "badge": "Lançamento Oficial",
    "year": 2027,
    "km": 0,
    "color": "Sob consulta (0 km)",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Manual 5 marchas",
    "price": 94990,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.fiat.com.br/content/dam/fiat/argo-x/galeria/full-frontal-desk.webp",
    "listingUrl": "https://www.fiat.com.br/carros/argo-x.html",
    "listingStatus": "estoque",
    "listingNote": "Pré-venda oficial Fiat Brasil (lote promocional a partir de R$ 94.990; tabela regular R$ 97.990).",
    "dealer": {
      "name": "Fiat Brasil — Lançamento Oficial (SP)",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Rede de Concessionárias SP",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Firefly Flex (3 cilindros)",
      "power": "75 cv (E) / 71 cv (G) • 10,7 kgfm",
      "consumptionCity": "14,2 km/l (G) / 9,8 km/l (E)",
      "consumptionRoad": "14,7 km/l (G) / 10,4 km/l (E)",
      "trunk": "357 Litros",
      "warranty": "Garantia oficial de fábrica Fiat Brasil",
      "features": [
        "Faróis Full LED + Lanternas em LED Pixel Design",
        "6 Airbags + Pacote ADAS completo de série",
        "Painel Digital 10,25\" + Multimídia 10,25\" Sem Fio",
        "Vidros elétricos traseiros e retrovisores elétricos",
        "Acabamentos externos pintados na cor da carroceria",
        "Porta-malas de 357 Litros"
      ]
    },
    "financing": {
      "downPayment": 28497,
      "financedAmount": 66493,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2394
    },
    "cautelarStatus": "",
    "tags": [
      "Lançamento 2026/2027",
      "0 km",
      "Full LED",
      "ADAS de série"
    ],
    "portal": "Fiat Oficial",
    "priceTier": null,
    "verifiedAt": "2026-12-16",
    "notes": "Preço promocional de lançamento do 1º lote na pré-venda oficial Fiat Brasil (tabela regular R$ 97.990)."
  },
  {
    "id": "fiat-argo-x-audace-mhev",
    "isTarget": true,
    "modelCategory": "Fiat Argo X",
    "title": "Fiat Argo X Audace Turbo 200 MHEV CVT (Híbrido Leve)",
    "badge": "Híbrido Leve • 0 km",
    "year": 2027,
    "km": 0,
    "color": "Sob consulta (0 km)",
    "fuel": "Híbrido Leve Flex (MHEV 12V)",
    "transmission": "Automático CVT (7 marchas)",
    "price": 119990,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.fiat.com.br/content/dam/fiat/argo-x/tudo-sobre/motorizacao-mhev.webp",
    "listingUrl": "https://www.fiat.com.br/carros/argo-x.html",
    "listingStatus": "estoque",
    "listingNote": "Pré-venda oficial Fiat Brasil — versão topo Turbo 200 Híbrido Leve CVT (até R$ 120k).",
    "dealer": {
      "name": "Fiat Brasil — Lançamento Oficial (SP)",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "Rede de Concessionárias SP",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex + Sistema Híbrido Leve 12V (MHEV)",
      "power": "116 cv • 20,4 kgfm de torque",
      "consumptionCity": "Híbrido Leve 12V (auxílio em arrancadas)",
      "consumptionRoad": "Câmbio CVT 7 marchas simuladas",
      "trunk": "357 Litros",
      "warranty": "Garantia oficial de fábrica Fiat Brasil",
      "features": [
        "Motor Turbo 200 Híbrido Leve (MHEV 12V)",
        "Câmbio Automático CVT de 7 marchas simuladas",
        "Suspensão elevada (200 mm de vão livre do solo)",
        "6 Airbags + Pacote ADAS (AEB + Alerta de Faixa)",
        "Painel Digital 10,25\" + Multimídia 10,25\" Sem Fio",
        "Faróis e Lanternas Full LED Pixel Design em X"
      ]
    },
    "financing": {
      "downPayment": 35997,
      "financedAmount": 83993,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3024
    },
    "cautelarStatus": "",
    "tags": [
      "Lançamento 2026/2027",
      "Híbrido MHEV",
      "Automático CVT",
      "Até 120k"
    ],
    "portal": "Fiat Oficial",
    "priceTier": null,
    "verifiedAt": "2026-12-16",
    "notes": "Versão automática híbrida leve de lançamento (opcionais Pack Impetus +R$ 5.990 / Pack La Prima +R$ 2.490)."
  },
  {
    "id": "cnm-9336927",
    "isTarget": true,
    "modelCategory": "BYD Dolphin EV",
    "title": "BYD Dolphin EV GS Elétrico",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 31000,
    "color": "Amarela",
    "fuel": "100% Elétrico",
    "transmission": "Automático (redução única)",
    "price": 121990,
    "fipePrice": 115077,
    "priceVsFipe": "+R$ 6.913 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1474456/9336927/byd-dolphin-em-sao-paulo-sp-9460c202.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/byd-dolphin-ev-gs-eletrico-2024-mecanico-amarela-RS121990/id-9336927/",
    "dealer": {
      "name": "Arena Feiroes Ltda",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "Elétrico (Bateria Blade 44,9 kWh)",
      "power": "95 cv • 18,3 kgfm",
      "range": "291 km (PBEV) / ~360 km urbano",
      "consumptionCity": "0 L/100km (100% Elétrico)",
      "consumptionRoad": "Recarga rápida DC",
      "trunk": "250 Litros",
      "warranty": "Garantia de bateria BYD (consultar anúncio)",
      "features": [
        "100% Elétrico (Isenção Rodízio SP)",
        "Tela Giratória 12.8\"",
        "Câmera 360°",
        "6 Airbags"
      ]
    },
    "financing": {
      "downPayment": 36597,
      "financedAmount": 85393,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 3075
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "100% Elétrico"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9336529",
    "isTarget": true,
    "modelCategory": "Volkswagen Tera Automático",
    "title": "Volkswagen Tera 1.0 TSI High 170 12V",
    "badge": "Abaixo da FIPE",
    "year": 2026,
    "km": 40274,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 110490,
    "fipePrice": 124644,
    "priceVsFipe": "-R$ 14.154 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/87006/9336529/volkswagen-tera-em-piracicaba-sp-5be4e9e3.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-piracicaba/volkswagen-tera-1.0-tsi-high-170-12v-4p-2026-automatico-prata-RS110490/id-9336529/",
    "dealer": {
      "name": "LOCALIZA SEMINOVOS Morumbi Piracicaba",
      "city": "Piracicaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TSI Turbo Flex (170 TSI)",
      "power": "116 cv (E) / 109 cv (G) • 16,8 kgfm",
      "consumptionCity": "12,4 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,6 km/l (E)",
      "trunk": "350 Litros",
      "warranty": "Garantia Volkswagen (consultar anúncio)",
      "features": [
        "Painel Digital VW",
        "Central VW Play 10.1\"",
        "6 Airbags",
        "Frenagem Autônoma de Emergência (AEB)"
      ]
    },
    "financing": {
      "downPayment": 33147,
      "financedAmount": 77343,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2785
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k",
      "Abaixo da FIPE"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "priceTier": null
  },
  {
    "id": "cnm-9337543",
    "isTarget": false,
    "modelCategory": "Citroën Basalt Automático",
    "title": "Citroën Basalt 1.0 Dark Edition 200 Turbo",
    "badge": "Acima da FIPE",
    "year": 2026,
    "km": 39830,
    "color": "Cinza",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 105390,
    "fipePrice": 102223,
    "priceVsFipe": "+R$ 3.167 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/393405/9337543/citroen-basalt-em-sorocaba-sp-f5f679da.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sorocaba/citroen-basalt-1.0-dark-edition-200-turbo-4p-2026-automatico-cinza-RS105390/id-9337543/",
    "dealer": {
      "name": "Localiza Seminovos Sorocaba Vila Lucy",
      "city": "Sorocaba",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo 200 Flex / 1.0 Firefly",
      "power": "130 cv (T200) / 75 cv (1.0)",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "13,7 km/l (G) / 9,6 km/l (E)",
      "trunk": "490 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas de 490L",
        "Câmbio Automático CVT (T200)",
        "Central Multimídia 10\"",
        "Câmera de Ré"
      ]
    },
    "financing": {
      "downPayment": 31617,
      "financedAmount": 73773,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2656
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "120k"
  },
  {
    "id": "cnm-9338434",
    "isTarget": false,
    "modelCategory": "Volkswagen Polo Automático",
    "title": "Volkswagen Polo 1.0 TSI Sense 12V",
    "badge": "Acima da FIPE",
    "year": 2025,
    "km": 26000,
    "color": "Branca Metálica",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 87900,
    "fipePrice": 87010,
    "priceVsFipe": "+R$ 890 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1474455/9338434/volkswagen-polo-em-santo-andre-sp-bd791dde.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-santo-andre/volkswagen-polo-1.0-tsi-sense-12v-2025-automatico-branca-metalica-RS87900/id-9338434/",
    "dealer": {
      "name": "Arena Plaza",
      "city": "Santo André",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 170 TSI / 200 TSI Turbo Flex",
      "power": "116 cv (170 TSI) / 128 cv (200 TSI)",
      "consumptionCity": "12,5 km/l (G) / 8,7 km/l (E)",
      "consumptionRoad": "15,3 km/l (G) / 10,8 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Câmbio Automático 6 marchas",
        "Plataforma MQB",
        "Faróis em LED",
        "VW Play"
      ]
    },
    "financing": {
      "downPayment": 26370,
      "financedAmount": 61530,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2215
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9209322",
    "isTarget": false,
    "modelCategory": "Chevrolet Onix Automático",
    "title": "Chevrolet Onix 1.0 Premier Turbo Ii",
    "badge": "Preço do anúncio",
    "year": 2026,
    "km": 39000,
    "color": "Vermelha",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 87790,
    "fipePrice": null,
    "priceVsFipe": "FIPE indisponível",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/188318/9209322/chevrolet-onix-em-sao-paulo-sp-908f3d55.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/chevrolet-onix-1.0-premier-turbo-ii-4p-2026-automatico-vermelha-RS87790/id-9209322/",
    "dealer": {
      "name": "Racing Multimarcas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 Turbo Flex (3 cilindros)",
      "power": "116 cv (E/G) • 16,8 kgfm",
      "consumptionCity": "11,9 km/l (G) / 8,3 km/l (E)",
      "consumptionRoad": "15,1 km/l (G) / 10,7 km/l (E)",
      "trunk": "303 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "Câmbio Automático 6 marchas",
        "MyLink 8\" + OnStar",
        "Ótimo consumo rodoviário"
      ]
    },
    "financing": {
      "downPayment": 26337,
      "financedAmount": 61453,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2213
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9338785",
    "isTarget": false,
    "modelCategory": "Hyundai HB20 Automático",
    "title": "Hyundai HB20 1.0 Copa Do Mundo Da Fifa Qatar Turbo",
    "badge": "Acima da FIPE",
    "year": 2023,
    "km": 74000,
    "color": "Prata",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 89900,
    "fipePrice": 83864,
    "priceVsFipe": "+R$ 6.036 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1474458/9338785/hyundai-hb20-em-sao-paulo-sp-2b8ec673.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/hyundai-hb20-1.0-copa-do-mundo-da-fifa-qatar-turbo-4p-2023-automatico-prata-RS89900/id-9338785/",
    "dealer": {
      "name": "Auto Shopping Das Nacoes Unidas",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.0 TGDI Turbo Flex",
      "power": "120 cv (E/G) • 17,5 kgfm",
      "consumptionCity": "12,2 km/l (G) / 8,6 km/l (E)",
      "consumptionRoad": "14,3 km/l (G) / 10,3 km/l (E)",
      "trunk": "300 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "6 Airbags de série",
        "Câmbio Automático 6 marchas",
        "Central Multimídia 8\"",
        "Controle de Estabilidade"
      ]
    },
    "financing": {
      "downPayment": 26970,
      "financedAmount": 62930,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 2266
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 120k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "100k"
  },
  {
    "id": "cnm-9338322",
    "isTarget": false,
    "modelCategory": "Fiat Cronos Automático",
    "title": "Fiat Cronos 1.3 Drive 8V",
    "badge": "Acima da FIPE",
    "year": 2024,
    "km": 47177,
    "color": "Outra",
    "fuel": "Flex (Etanol/Gasolina)",
    "transmission": "Automático",
    "price": 78900,
    "fipePrice": 78379,
    "priceVsFipe": "+R$ 521 vs FIPE",
    "image": "https://www.chavesnamao.com.br/imn/0640x0400/N/veiculos/1393763/9338322/fiat-cronos-em-sao-paulo-sp-83f87d44.jpg",
    "listingUrl": "https://www.chavesnamao.com.br/carro/sp-sao-paulo/fiat-cronos-1.3-drive-8v-2024-automatico-outra-RS78900/id-9338322/",
    "dealer": {
      "name": "Unidas Seminovos (Belenzinho)",
      "city": "São Paulo",
      "state": "SP",
      "neighborhood": "",
      "whatsapp": "",
      "verified": true
    },
    "specs": {
      "engine": "1.3 Firefly Flex 8V",
      "power": "107 cv (E) / 98 cv (G) • 13,7 kgfm",
      "consumptionCity": "13,0 km/l (G) / 9,3 km/l (E)",
      "consumptionRoad": "14,9 km/l (G) / 10,8 km/l (E)",
      "trunk": "525 Litros",
      "warranty": "Consultar garantia no anúncio",
      "features": [
        "Porta-malas gigante de 525L",
        "Câmbio Automático CVT",
        "Central Multimídia 7\"",
        "Baixo custo de manutenção"
      ]
    },
    "financing": {
      "downPayment": 23670,
      "financedAmount": 55230,
      "months": 48,
      "interestRate": 2.5,
      "monthlyInstallment": 1989
    },
    "cautelarStatus": "",
    "tags": [
      "Anúncio verificado",
      "Chaves na Mão",
      "Até R$ 80k"
    ],
    "portal": "Chaves na Mão",
    "verifiedAt": "2026-12-16",
    "isSuggestion": true,
    "priceTier": "80k"
  }
];


/**
 * Regiões de busca em SP. Cada região agrupa cidades reais do estado.
 * Os chips de filtro são gerados a partir daqui + do catálogo: regiões sem
 * oferta não aparecem, e novas cidades passam a aparecer sozinhas quando o
 * catálogo cresce.
 */
const REGIOES_SP = [
  { key: 'capital', label: 'SP Capital', cities: ['sao paulo'] },
  { key: 'abc', label: 'Grande SP & ABC', cities: ['santo andre', 'sao bernardo do campo', 'sao bernardo', 'sao caetano do sul', 'diadema', 'maua', 'guarulhos', 'osasco', 'cotia', 'taboao da serra', 'caieiras', 'franco da rocha', 'mogi das cruzes', 'suzano', 'poa', 'itapecerica da serra', 'embu das artes', 'carapicuiba', 'itapevi', 'itaquaquecetuba', 'ferraz de vasconcelos', 'jandira', 'ribeirao pires', 'aruja'] },
  { key: 'alphaville', label: 'Alphaville / Barueri', cities: ['barueri', 'santana de parnaiba'] },
  { key: 'campinas', label: 'Campinas e Região', cities: ['campinas', 'hortolandia', 'sumare', 'indaiatuba', 'valinhos', 'vinhedo', 'paulinia', 'mogi guacu', 'mogi mirim', 'jaguariuna', 'itapira'] },
  { key: 'ribeirao', label: 'Ribeirão Preto', cities: ['ribeirao preto', 'sertaozinho', 'jaboticabal', 'bebedouro'] },
  { key: 'vale', label: 'SJC / Vale do Paraíba', cities: ['sao jose dos campos', 'taubate', 'jacarei', 'cacapava', 'guaratingueta', 'pindamonhangaba', 'lorena', 'caraguatatuba', 'ubatuba', 'sao sebastiao'] },
  { key: 'sorocaba', label: 'Sorocaba e Região', cities: ['sorocaba', 'votorantim', 'itapetininga', 'itu', 'salto', 'mairinque', 'sao roque', 'porto feliz', 'tatui', 'boituva'] },
  { key: 'litoral', label: 'Santos / Baixada Santista', cities: ['santos', 'sao vicente', 'guaruja', 'praia grande', 'cubatao', 'mongagua', 'itanhaem', 'peruibe'] },
  { key: 'jundiai', label: 'Jundiaí / Piracicaba', cities: ['jundiai', 'piracicaba', 'limeira', 'americana', 'santa barbara d oeste', 'atibaia', 'braganca paulista', 'itatiba', 'araras', 'leme', 'varzea paulista', 'campo limpo paulista'] },
  { key: 'bauru', label: 'Bauru / Marília', cities: ['bauru', 'marilia', 'jau', 'botucatu', 'lencois paulista', 'ourinhos', 'assis', 'avare', 'lins'] },
  { key: 'saocarlos', label: 'São Carlos / Araraquara', cities: ['sao carlos', 'araraquara', 'rio claro', 'matao'] },
  { key: 'riopreto', label: 'São José do Rio Preto', cities: ['sao jose do rio preto', 'catanduva', 'aracatuba', 'birigui', 'votuporanga'] },
  { key: 'prudente', label: 'Presidente Prudente', cities: ['presidente prudente'] },
  { key: 'franca', label: 'Franca / Barretos', cities: ['franca', 'barretos'] }
];

const BUDGET_LIMIT = 80000;

function normalizar(str) {
  return (str || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function regiaoDaCidade(cidade) {
  const alvo = normalizar(cidade);
  if (!alvo) return null;
  return REGIOES_SP.find((r) => r.cities.some((c) => alvo.includes(c))) || null;
}

class AutoRadarDataService {
  constructor() {
    this.cars = [];
    this.customCars = [];
    this.favorites = new Set();
    this.lastSync = null;
    this.usingFallback = false;
  }

  async init() {
    this.loadFavorites();
    this.loadCustomCars();
    await this.reload();
    return this.cars;
  }

  /**
   * Busca o catálogo publicado em data/cars.json.
   * `bust=true` ignora o cache do navegador (usado pelo botão de atualizar).
   */
  async reload(bust = false) {
    const url = bust ? `data/cars.json?ts=${Date.now()}` : 'data/cars.json';
    try {
      const resp = await fetch(url, bust ? { cache: 'no-store' } : undefined);
      if (!resp.ok) throw new Error(`HTTP ${resp.status} ao carregar data/cars.json`);
      const json = await resp.json();
      const cars = Array.isArray(json.cars) ? json.cars : [];
      if (cars.length === 0) throw new Error('data/cars.json sem veículos');

      this.cars = cars;
      this.metadata = json.metadata || {};
      this.lastSync = this.metadata.lastUpdated || new Date().toISOString();
      this.usingFallback = false;
      localStorage.setItem(STORAGE_KEY_LAST_SYNC, String(this.lastSync));
      return { ok: true, count: cars.length, updatedAt: this.lastSync, cached: false };
    } catch (err) {
      console.warn('[AutoRadar] usando fallback offline:', err.message);
      this.cars = [...DEFAULT_CARS_DATABASE];
      this.metadata = { lastUpdated: localStorage.getItem(STORAGE_KEY_LAST_SYNC) || new Date().toISOString() };
      this.lastSync = this.metadata.lastUpdated;
      this.usingFallback = true;
      return { ok: false, count: this.cars.length, updatedAt: this.lastSync, error: err.message };
    } finally {
      if (this.customCars.length > 0) this.cars = [...this.customCars, ...this.cars];
    }
  }

  loadFavorites() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FAVORITES);
      if (saved) this.favorites = new Set(JSON.parse(saved));
    } catch (e) {
      this.favorites = new Set();
    }
  }

  toggleFavorite(carId) {
    if (this.favorites.has(carId)) this.favorites.delete(carId);
    else this.favorites.add(carId);
    localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify([...this.favorites]));
    return this.favorites.has(carId);
  }

  isFavorite(carId) {
    return this.favorites.has(carId);
  }

  getFavoriteCars() {
    return this.cars.filter((c) => this.favorites.has(c.id));
  }

  loadCustomCars() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CUSTOM_CARS);
      if (saved) {
        if (saved.includes('unsplash')) {
          localStorage.removeItem(STORAGE_KEY_CUSTOM_CARS);
          this.customCars = [];
        } else {
          this.customCars = JSON.parse(saved);
        }
      }
    } catch (e) {
      this.customCars = [];
    }
  }

  /** Só aceita links http(s) — evita javascript:/data: vindos do formulário. */
  sanitizeUrl(value) {
    const raw = (value || '').toString().trim();
    if (!raw) return '';
    try {
      const url = new URL(raw, window.location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch (e) {
      return '';
    }
  }

  addCustomCar(newCar) {
    newCar.id = 'custom-' + Date.now();
    newCar.isCustom = true;
    newCar.isTarget = ['Fiat Pulse Automático', 'BYD Dolphin Mini', 'Volkswagen Tera Automático', 'Fiat Argo X'].includes(newCar.modelCategory);
    newCar.listingUrl = this.sanitizeUrl(newCar.listingUrl || newCar.link);
    newCar.price = Number(newCar.price) || 0;
    newCar.km = Number(newCar.km) || 0;
    newCar.financing = {
      downPayment: Math.round(newCar.price * 0.3),
      months: 48,
      interestRate: 2.5
    };
    this.customCars.unshift(newCar);
    this.cars.unshift(newCar);
    localStorage.setItem(STORAGE_KEY_CUSTOM_CARS, JSON.stringify(this.customCars));
    return newCar;
  }

  removeCustomCar(carId) {
    this.customCars = this.customCars.filter((c) => c.id !== carId);
    this.cars = this.cars.filter((c) => c.id !== carId);
    localStorage.setItem(STORAGE_KEY_CUSTOM_CARS, JSON.stringify(this.customCars));
  }

  getAllCars() {
    return this.cars;
  }

  getTargetCars() {
    return this.cars.filter((c) => c.isTarget);
  }

  getElectricCars() {
    return this.cars.filter(
      (c) =>
        (c.fuel && normalizar(c.fuel).includes('eletrico')) ||
        (c.modelCategory && normalizar(c.modelCategory).includes('eletrico')) ||
        (c.modelCategory && normalizar(c.modelCategory).includes('dolphin'))
    );
  }

  getSuggestionCars() {
    return this.cars.filter((c) => !c.isTarget || c.isSuggestion);
  }

  getCarById(id) {
    return this.cars.find((c) => c.id === id);
  }

  /** Preço usado nos filtros: alvo de negociação quando existe. */
  static effectivePrice(car) {
    return Number(car.negotiatedTarget || car.price || 0);
  }

  getOffersUnderBudget(limit = BUDGET_LIMIT) {
    return this.cars.filter((c) => AutoRadarDataService.effectivePrice(c) <= limit);
  }

  getBudgetStats(limit = BUDGET_LIMIT) {
    const total = this.cars.length;
    const dentro = this.getOffersUnderBudget(limit).length;
    return { limit, total, dentro, fora: total - dentro };
  }

  /**
   * Regiões com oferta no catálogo atual, com contagem.
   * Regiões vazias são omitidas para não gerar filtro que sempre esvazia a tela.
   */
  getRegions() {
    const contagem = new Map();
    let semRegiao = 0;

    for (const car of this.cars) {
      if ((car.dealer?.state || 'SP') !== 'SP') continue;
      const regiao = regiaoDaCidade(car.dealer?.city) || regiaoDaCidade(car.dealer?.neighborhood);
      if (regiao) contagem.set(regiao.key, (contagem.get(regiao.key) || 0) + 1);
      else semRegiao += 1;
    }

    return REGIOES_SP
      .map((r) => ({ ...r, count: contagem.get(r.key) || 0 }))
      .filter((r) => r.count > 0)
      .sort((a, b) => b.count - a.count)
      .concat(semRegiao > 0 ? [{ key: 'outras', label: 'Outras cidades', cities: [], count: semRegiao, catchAll: true }] : []);
  }

  /** UFs presentes no catálogo, com contagem, SP sempre primeiro. */
  getStates() {
    const contagem = new Map();
    for (const car of this.cars) {
      const uf = car.dealer?.state || 'SP';
      contagem.set(uf, (contagem.get(uf) || 0) + 1);
    }
    return [...contagem.entries()]
      .map(([uf, count]) => ({ uf, count }))
      .sort((a, b) => (a.uf === 'SP' ? -1 : b.uf === 'SP' ? 1 : b.count - a.count));
  }

  /** Filtro por estado. 'all' libera todos. */
  static matchesState(car, uf) {
    if (!uf || uf === 'all') return true;
    return (car.dealer?.state || 'SP') === uf;
  }

  static matchesRegion(car, regionKey) {
    if (!regionKey || regionKey === 'all') return true;
    const region = REGIOES_SP.find((r) => r.key === regionKey);
    const cidade = normalizar(car.dealer?.city);
    const bairro = normalizar(car.dealer?.neighborhood);

    if (!region) {
      // "outras": cidades que não caem em nenhuma região mapeada
      return !regiaoDaCidade(cidade) && !regiaoDaCidade(bairro);
    }
    return region.cities.some((c) => cidade.includes(c)) || region.cities.some((c) => bairro.includes(c));
  }

  /** Estatísticas por modelo alvo, para os cards de destaque (sem texto fixo). */
  getModelStats(uf = 'all') {
    const grupos = [
      { key: 'pulse', label: 'Fiat Pulse Automático', match: (c) => c.isTarget && normalizar(c.modelCategory).includes('pulse') },
      { key: 'byd', label: 'BYD Dolphin (Elétrico)', match: (c) => c.isTarget && normalizar(c.modelCategory).includes('dolphin') },
      { key: 'tera', label: 'Volkswagen Tera Automático', match: (c) => c.isTarget && normalizar(c.modelCategory).includes('tera') },
      { key: 'argox', label: 'Fiat Argo X', match: (c) => c.isTarget && (normalizar(c.modelCategory).includes('argo x') || normalizar(c.title).includes('argo x')) }
    ];

    return grupos.map((g) => {
      const lista = this.cars.filter((c) => g.match(c) && AutoRadarDataService.matchesState(c, uf));
      const precos = lista.map((c) => Number(c.price)).filter((n) => n > 0).sort((a, b) => a - b);
      return {
        key: g.key,
        label: g.label,
        count: lista.length,
        min: precos[0] || 0,
        max: precos[precos.length - 1] || 0,
        underBudget: lista.filter((c) => AutoRadarDataService.effectivePrice(c) <= BUDGET_LIMIT).length,
        eletricos: lista.filter((c) => normalizar(c.fuel).includes('eletrico')).length
      };
    });
  }

  getCatalogUpdatedAt() {
    return this.lastSync;
  }

  getLastSyncFormatted() {
    if (!this.lastSync) return 'sem registro';
    try {
      const d = new Date(this.lastSync);
      if (Number.isNaN(d.getTime())) return 'sem registro';
      const isToday = d.toDateString() === new Date().toDateString();
      const time = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      return isToday ? `hoje às ${time}` : `${d.toLocaleDateString('pt-BR')} às ${time}`;
    } catch (e) {
      return 'sem registro';
    }
  }
}

// Instância global para consumo no app
window.autoRadarData = new AutoRadarDataService();
window.AutoRadarDataService = AutoRadarDataService;
window.AutoRadarRegions = REGIOES_SP;
window.AutoRadarBudget = BUDGET_LIMIT;
window.autoRadarNormalize = normalizar;
