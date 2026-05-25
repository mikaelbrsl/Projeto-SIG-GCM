export interface LocalOperacional {
  id?: number;
  nome: string;
  bairro: string;
  tipo: 'posto' | 'setor';
  escala: string; // 24/120 para posto, 6h diárias para setor
}