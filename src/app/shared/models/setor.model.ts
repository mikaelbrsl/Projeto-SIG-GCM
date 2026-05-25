export interface Setor {
  id?: number; // Opcional, pois no POST o banco gera o ID
  nome: string;
  sigla: string;
  responsavel: string;
}