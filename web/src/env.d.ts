// Diz ao TypeScript quais variáveis de ambiente o app lê.
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
