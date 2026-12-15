# PlayDesk

O PlayDesk é um painel de operação de uma plataforma de jogos online, com catálogo de jogos, jogadores com risco de abandono e um feed em tempo real, feito para estudo e portfólio de front-end.

Todos os dados são **fictícios** e ficam na memória do servidor: reiniciar o servidor zera os bônus.

## Funcionalidades

- **Jogos:** lista paginada, busca, filtro por tipo e tela de detalhe.
- **Jogadores:** risco de abandono (calculado pelos dias sem acessar) e envio de bônus de R$ 1 a R$ 500.
- **Ao vivo:** atividade em tempo real, com aviso de queda e reconexão automática.
- Filtros e página ficam na URL; toda lista trata carregando, erro, vazio e sucesso.

## Tecnologias

- **web:** React 19, TypeScript, TanStack Router, TanStack Query, Axios, Socket.IO, Tailwind CSS 4 e Vite.
- **server:** Node.js, Express 5 e Socket.IO.

## Como rodar

Requer Node.js 22.12 ou superior. Abra dois terminais.

```bash
# terminal 1: API em http://localhost:3001
cd server
npm install
npm run dev

# terminal 2: site em http://localhost:5173
cd web
npm install
npm run dev
```

No Windows, se o PowerShell bloquear o `npm`, use `npm.cmd`.

### Configuração (opcional)

Os valores padrão já funcionam. Para mudá-los, copie o `.env.example` de cada pasta para `.env`.

| Variável            | Pasta  | Padrão                  | Para que serve                           |
| ------------------- | ------ | ----------------------- | ---------------------------------------- |
| `PORT`              | server | `3001`                  | Porta da API                             |
| `CORS_ORIGINS`      | server | `http://localhost:5173` | Sites autorizados, separados por vírgula |
| `ENABLE_DEV_ROUTES` | server | `false`                 | Libera a rota que derruba conexões       |
| `VITE_API_URL`      | web    | `http://localhost:3001` | Endereço da API (vai para o navegador)   |

## Rotas da API

| Rota                                | Descrição                                                           |
| ----------------------------------- | ------------------------------------------------------------------- |
| `GET /api/games?page&search&type`   | Lista de jogos                                                      |
| `GET /api/games/:id`                | Um jogo                                                             |
| `GET /api/games-meta`               | Tipos de jogo                                                       |
| `GET /api/players?page&search&risk` | Lista de jogadores                                                  |
| `POST /api/players/:id/bonus`       | Corpo `{ "amount": 50 }`                                            |
| `POST /api/dev/kick`                | Derruba as conexões em tempo real (só com `ENABLE_DEV_ROUTES=true`) |

Nas duas listas, `?simulate=slow`, `error` ou `empty` força cada estado. Funciona também na URL do site.

## Limitações conhecidas

Não há login nem banco de dados. Antes de publicar de verdade, a rota de bônus precisaria de autenticação e limite de requisições.
