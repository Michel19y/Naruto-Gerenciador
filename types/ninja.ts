// types/ninja.ts
export interface Ninja {
  id?: string;
  ninja: string;
  preco: number;
  fragmentos_atual: number;
  fragmentos_total: number;
  saldo?: number | null;
  estrelas?: number;
  elemento?: string;
  collection?: string;
}