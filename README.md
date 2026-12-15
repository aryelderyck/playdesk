# PlayDesk

O PlayDesk é um painel de operação de uma plataforma de jogos online, com catálogo de jogos, jogadores com risco de abandono e um feed em tempo real, feito para estudo e portfólio de front-end.

> Todos os dados são **fictícios** e ficam na memória do servidor: reiniciar o servidor zera os bônus.

![Tela de jogos, com busca, filtros e paginação](docs/screenshots/games.png)

| Jogadores                                                          | Ao vivo                                                     | Modo escuro                                              |
| ------------------------------------------------------------------ | ----------------------------------------------------------- | -------------------------------------------------------- |
| ![Lista de jogadores com risco alto](docs/screenshots/players.png) | ![Feed de apostas em tempo real](docs/screenshots/live.png) | ![Jogos no tema escuro](docs/screenshots/games-dark.png) |

## Funcionalidades

- **Jogos:** lista paginada, busca por nome, filtros por tipo e provedor, tela de detalhe.
- **Jogadores:** risco de abandono calculado pelos dias sem acessar, filtro por risco e envio de bônus de R$ 1 a R$ 500.
- **Ao vivo:** apostas chegando em tempo real, com aviso de queda e reconexão automática.
- **Modo escuro:** segue o tema do sistema até você escolher, e depois lembra a escolha.
- Busca que ignora acentos (`joao` encontra `João`).

## Tecnologias

| Parte     | Ferramentas                                                                                             |
| --------- | ------------------------------------------------------------------------------------------------------- |
| Front-end | React 19, TypeScript (estrito), TanStack Router, TanStack Query, Axios, Socket.IO, Tailwind CSS 4, Vite |
| Back-end  | Node.js, Express 5, Socket.IO                                                                           |
| Qualidade | ESLint, Prettier                                                                                        |

## Arquitetura

```mermaid
flowchart LR
  subgraph web["web/ (navegador)"]
    Pages["Telas"] --> Queries["TanStack Query"] --> Client["Axios"]
    Live["Tela Ao vivo"] --> Socket["Socket.IO client"]
  end
  subgraph server["server/ (Node.js)"]
    Routes["Rotas Express<br/>validação e paginação"] --> Data["Dados fictícios"]
    Feed["Gerador de atividade"] --> Data
  end
  Client -- "HTTP (REST)" --> Routes
  Feed -- "eventos em tempo real" --> Socket
```

## Decisões técnicas

- **A URL é o estado dos filtros.** O link pode ser compartilhado, a atualização da página mantém a tela e o botão voltar funciona. Parâmetros inválidos são descartados.
- **Os quatro estados de dados ficam em um componente.** Carregando, erro, vazio e sucesso são tratados em [`QueryState`](web/src/components/QueryState.tsx), então nenhuma tela esquece um deles.
- **Requisições antigas são canceladas.** Quando os filtros mudam, o `AbortSignal` evita que uma resposta atrasada sobrescreva a nova.
- **Dado derivado não é armazenado.** O risco é calculado a cada resposta e nunca fica desatualizado.
- **O servidor valida toda entrada.** A validação do formulário é só conforto para quem usa.
- **Origem conferida também no WebSocket.** CORS não se aplica a WebSocket, então o servidor verifica a origem na conexão.
- **Poucas dependências.** Os componentes visuais são próprios, no estilo shadcn/ui.

## Como rodar

Requer Node.js 22.12 ou superior.

```bash
npm run setup          # instala raiz, server e web

# terminal 1: API em http://localhost:3001
cd server
npm run dev

# terminal 2: site em http://localhost:5173
cd web
npm run dev
```

No Windows, se o PowerShell bloquear o `npm`, use `npm.cmd`. O aviso `.env not found` do servidor é esperado: o arquivo é opcional.

### Configuração (opcional)

Os valores padrão já funcionam. Para mudá-los, copie o `.env.example` de cada pasta para `.env`.

| Variável            | Pasta  | Padrão                  | Para que serve                           |
| ------------------- | ------ | ----------------------- | ---------------------------------------- |
| `PORT`              | server | `3001`                  | Porta da API                             |
| `CORS_ORIGINS`      | server | `http://localhost:5173` | Sites autorizados, separados por vírgula |
| `ENABLE_DEV_ROUTES` | server | `false`                 | Libera a rota que derruba conexões       |
| `VITE_API_URL`      | web    | `http://localhost:3001` | Endereço da API (vai para o navegador)   |

## API

| Rota                                       | Descrição                          |
| ------------------------------------------ | ---------------------------------- |
| `GET /api/games?page&search&type&provider` | Lista paginada de jogos            |
| `GET /api/games/:id`                       | Um jogo                            |
| `GET /api/games-meta`                      | Tipos e provedores para os filtros |
| `GET /api/players?page&search&risk`        | Lista paginada de jogadores        |
| `POST /api/players/:id/bonus`              | Envia bônus: `{ "amount": 50 }`    |
| `POST /api/dev/kick`                       | Derruba as conexões em tempo real  |

A última rota só existe com `ENABLE_DEV_ROUTES=true`. Erros voltam como `{ "error": "mensagem" }`, com o status HTTP correspondente.

### Como ver cada estado de tela

Acrescente `?simulate=slow`, `?simulate=error` ou `?simulate=empty` à URL do site em Jogos ou Jogadores.

## Estrutura

```
playdesk/
├── server/src/
│   ├── data/        dados fictícios
│   ├── http/        validação, erros, CORS, paginação
│   └── routes/      rotas REST
└── web/src/
    ├── components/  peças reaproveitadas
    ├── features/    uma pasta por assunto: games, players, live
    └── lib/         cliente HTTP, parâmetros da URL, formatação
```

## Qualidade

```bash
npm run check   # lint, formatação, checagem de tipos e build
```

## Limitações e próximos passos

- Não há login nem banco de dados. Publicada, a rota de bônus precisaria de autenticação e limite de requisições.
- Não há testes automatizados.
- Próximo passo possível: trocar o catálogo fictício por dados reais de jogos, por meio do servidor.
