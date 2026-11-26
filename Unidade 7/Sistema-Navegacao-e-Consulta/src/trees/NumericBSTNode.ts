// Representa um nó numérico da BST.
export class NumericBSTNode {
  // Subárvore esquerda.
  left: NumericBSTNode | null = null;
  // Subárvore direita.
  right: NumericBSTNode | null = null;

  // Inicializa o valor imutável do nó.
  constructor(public readonly value: number) {}
}