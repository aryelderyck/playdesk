// Catálogo fictício, gerado por combinação de palavras. É determinístico:
// cada reinício produz os mesmos jogos, então os ids nas URLs continuam valendo.
const PREFIXES = ["Golden", "Neon", "Lucky", "Cosmic", "Wild", "Royal"];
const SUFFIXES = ["Tiger", "Diamonds", "Rocket", "Temple", "Fortune", "Wheel"];
export const PROVIDERS = ["Aurora Studios", "Pixel Forge", "Nova Play", "Lumen Games"];
const VOLATILITIES = ["low", "medium", "high"];

export const GAME_TYPES = ["slot", "roulette", "blackjack", "crash"];

export const games = PREFIXES.flatMap((prefix, row) =>
  SUFFIXES.map((suffix, column) => {
    const index = row * SUFFIXES.length + column;
    return {
      id: index + 1,
      name: `${prefix} ${suffix}`,
      type: GAME_TYPES[index % GAME_TYPES.length],
      provider: PROVIDERS[(row + column) % PROVIDERS.length],
      rtp: 94 + (index % 5) * 0.5,
      volatility: VOLATILITIES[index % VOLATILITIES.length],
    };
  }),
);
