// Formato de um produto, igual ao arquivo produto.ts do backend
export interface Produto {
  id: number;
  nome: string;
  marca: string;
  descricao: string;
  preco: number;
  foto: string;
  quantidade: number;
}
