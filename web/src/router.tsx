// Todas as rotas em um só arquivo: o mapa do app.
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { GameDetailPage } from "./features/games/GameDetailPage";
import { GamesPage } from "./features/games/GamesPage";
import { validateGamesSearch } from "./features/games/search";
import { LivePage } from "./features/live/LivePage";
import { PlayersPage } from "./features/players/PlayersPage";
import { validatePlayersSearch } from "./features/players/search";

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: () => <p>Página não encontrada.</p>,
});

const gamesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  validateSearch: validateGamesSearch,
  component: GamesPage,
});

const gameDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/games/$gameId",
  component: GameDetailPage,
});

const playersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/players",
  validateSearch: validatePlayersSearch,
  component: PlayersPage,
});

const liveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/live",
  component: LivePage,
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([gamesRoute, gameDetailRoute, playersRoute, liveRoute]),
});

// Registra o router para o TypeScript conferir todos os caminhos e parâmetros do app.
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
