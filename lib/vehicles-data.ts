export interface Vehicle {
  id: string
  title: string
  year: number
  price: string
  km: string
  color: string
  fuel: string
  transmission: string
  location: string
  description: string
  features: string[]
  specs: { name: string; value: string }[]
  highlights: { name: string; value: string }[]
  images: string[]
  category: "sedan" | "suv" | "sports" | "pickup"
}

export const vehiclesData: Vehicle[] = [
  {
    id: "1",
    title: "Mercedes-Benz E250 Avantgarde 2.0 Turbo",
    year: 2017,
    price: "R$ 159.900",
    km: "50.000",
    color: "Preto",
    fuel: "Gasolina",
    transmission: "Automático 7G-Tronic",
    location: "Minas Gerais",
    description:
      "Mercedes-Benz E250 Avantgarde 2.0 Turbo 2017 em excelente estado de conservação. IPVA 2025 pago, 4 pneus runflat novos. Veículo com 211cv de potência, tração traseira, torque de 35,7kgfm, aceleração de 0 a 100km/h em 7,4s. Motor 2.0 Turbo, 4 cilindros, 16v com injeção direta.",
    features: [
      "Oito Airbags",
      'Rodas Aro 18"',
      "Câmera de Ré",
      "Faróis Full LED",
      "Ar Digital 3 Zonas",
      "Sistema Start/Stop",
      "Painel Digital Parcial",
      "Sensor de Luz e Chuva",
      "Direção Eletromecânica",
      "Freios ABS + BAS + EBD",
      "Sistema de Som Premium",
      "Central Multimídia com GPS",
      "Controle de Estabilidade e Tração",
      "Bancos em Couro com Ajustes Elétricos",
      "Chave Presencial com Partida por Botão",
      "Volante Multifuncional com Ajustes Elétricos",
      "Piloto Automático com Limitador de Velocidade",
    ],
    specs: [
      { name: "Potência", value: "211cv" },
      { name: "Tração", value: "Traseira" },
      { name: "Torque", value: "35,7kgfm" },
      { name: "0-100 km/h", value: "7,4s" },
      { name: "Motor", value: "2.0 Turbo, 4 cilindros, 16v" },
      { name: "Injeção", value: "Direta" },
    ],
    highlights: [
      { name: "IPVA", value: "Pago (2025)" },
      { name: "Pneus", value: "4 Runflat Novos" },
    ],
    images: [
      "/images/mercedes-front.jpg",
      "/images/mercedes-side.jpg",
      "/images/mercedes-e250-rear.jpg",
      "/images/mercedes-interior.jpg",
    ],
    category: "sedan",
  },
  {
    id: "2",
    title: "Porsche 718 Boxster 2.0 Turbo PDK",
    year: 2020,
    price: "R$ 490.000",
    km: "24.600",
    color: "Miami Blue",
    fuel: "Gasolina",
    transmission: "PDK 7 marchas",
    location: "Minas Gerais",
    description:
      "Porsche 718 Boxster 2.0 Turbo PDK 2020 na exclusiva cor Miami Blue. IPVA 2025 pago, PPF frontal e retrovisores aplicados. Conversível com capota elétrica que abre/fecha em até 10 segundos. Motor 2.0 Turbo Boxer com 300cv de potência, tração traseira, torque de 38,7kgfm e aceleração de 0 a 100km/h em apenas 4,9s.",
    features: [
      "Modo Sport",
      'Rodas Aro 20"',
      "Escapamento Esportivo",
      "Paddle Shifts no Volante",
      "Airbags Frontais e Laterais",
      "Direção Elétrica Progressiva",
      "Central Multimídia + Carplay",
      "Ar Condicionado Digital Dual Zone",
      "Capota Elétrica (abre/fecha em até 10s)",
      "Faróis Bi-Xênon com Luz Diurna em LED",
      "Bancos Elétricos em Couro com Aquecimento",
      "Sistema de Som Porsche Sound Package Plus",
      "Sensores de Estacionamento Dianteiro e Traseiro",
      "Freios ABS + EBD + Controle de Estabilidade e Tração",
    ],
    specs: [
      { name: "Potência", value: "300cv" },
      { name: "Tração", value: "Traseira" },
      { name: "Torque", value: "38,7kgfm" },
      { name: "0-100 km/h", value: "4,9s" },
      { name: "Motor", value: "2.0 Turbo Boxer, 4 cilindros" },
      { name: "Injeção", value: "Direta" },
    ],
    highlights: [
      { name: "IPVA", value: "Pago (2025)" },
      { name: "PPF", value: "Frontal e Retrovisores" },
      { name: "Cor", value: "Miami Blue" },
    ],
    images: [
      "/images/porsche-front.jpg",
      "/images/porsche-side-closed.jpg",
      "/images/porsche-side-open.jpg",
      "/images/porsche-interior.jpg",
    ],
    category: "sports",
  },
  {
    id: "3",
    title: "Fiat Toro 2.0 Diesel Volcano 4x4",
    year: 2023,
    price: "R$ 143.000",
    km: "37.470",
    color: "Branco",
    fuel: "Diesel",
    transmission: "Automático 9 marchas",
    location: "Minas Gerais",
    description:
      "Fiat Toro 2.0 Diesel Volcano 4x4 2023 com garantia de fábrica e IPVA 2025 pago. Aprova laudo. Pickup robusta com motor 2.0 Turbo Diesel de 170cv, tração 4x4, câmbio automático de 9 marchas. Aceleração de 0 a 100km/h em 10s com torque de 35,7kgfm.",
    features: [
      "Seis Airbags",
      "Câmera de Ré",
      "Faróis Full LED",
      'Painel Digital 7"',
      "Direção Elétrica",
      "Sensor de Chuva",
      "Bancos em Couro",
      "Freios ABS + EBD",
      "Sensor Crepuscular",
      "Ar Digital Dual Zone",
      'Central Multimídia 10,1"',
      "Alerta de Mudança de Faixa",
      "Assistente de Partida em Rampa",
      "Controle de Estabilidade e Tração",
      "Chave Presencial com Partida por Botão",
      "Volante com ajustes de altura e profundidade",
      "Sensor de Estacionamento Dianteiro e Traseiro",
    ],
    specs: [
      { name: "Potência", value: "170cv" },
      { name: "Tração", value: "4x4" },
      { name: "Torque", value: "35,7kgfm" },
      { name: "0-100 km/h", value: "10s" },
      { name: "Motor", value: "2.0 Turbo Diesel, 4 cilindros, 16v" },
      { name: "Câmbio", value: "Automático 9 marchas" },
    ],
    highlights: [
      { name: "IPVA", value: "Pago (2025)" },
      { name: "Garantia", value: "De Fábrica" },
      { name: "Laudo", value: "Aprovado" },
    ],
    images: ["/images/fiat-front.jpg", "/images/fiat-side.jpg", "/images/fiat-rear.jpg", "/images/fiat-interior.jpg"],
    category: "pickup",
  },
]

export function getVehicleById(id: string): Vehicle | undefined {
  return vehiclesData.find((vehicle) => vehicle.id === id)
}

export function getVehiclesByCategory(category: string): Vehicle[] {
  return vehiclesData.filter((vehicle) => vehicle.category === category)
}
