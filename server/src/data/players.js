const NAMES = [
  "Ana Lima",
  "Bruno Costa",
  "Carla Souza",
  "Diego Alves",
  "Elisa Rocha",
  "Felipe Nunes",
  "Gabriela Dias",
  "Heitor Ramos",
  "Isabela Melo",
  "João Pires",
  "Karina Lopes",
  "Lucas Freitas",
  "Marina Castro",
  "Nicolas Barros",
  "Olívia Teixeira",
  "Paulo Moura",
  "Quésia Farias",
  "Rafael Prado",
  "Sofia Cardoso",
  "Tiago Viana",
  "Úrsula Campos",
  "Vitor Sales",
  "Wanda Reis",
  "Yuri Borges",
];
const HIGH_RISK_DAYS = 14;
const MEDIUM_RISK_DAYS = 7;

export const RISK_LEVELS = ["low", "medium", "high"];

export const players = NAMES.map((name, index) => ({
  id: index + 1,
  name,
  daysInactive: (index * 5) % 31,
  bonusTotal: 0,
}));

function getRisk(daysInactive) {
  if (daysInactive >= HIGH_RISK_DAYS) return "high";
  if (daysInactive >= MEDIUM_RISK_DAYS) return "medium";
  return "low";
}

// O risco é um dado derivado: calculado na hora, nunca guardado.
// Assim ele não tem como ficar desatualizado em relação a daysInactive.
export function withRisk(player) {
  return { ...player, risk: getRisk(player.daysInactive) };
}
