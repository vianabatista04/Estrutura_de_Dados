import { Repository } from "./Repository";

// Implementa o contrato com um Map interno.
export class InMemoryRepository<K, V> implements Repository<K, V> {
  // Protege o mecanismo de armazenamento.
  private readonly data = new Map<K, V>();

  // Inclui ou atualiza uma associação.
  save(key: K, value: V): void {
    this.data.set(key, value);
  }

  // Obtém o valor pela chave.
  findById(key: K): V | undefined {
    return this.data.get(key);
  }

  // Consulta a existência da chave.
  has(key: K): boolean {
    return this.data.has(key);
  }

  // Remove a associação.
  delete(key: K): boolean {
    return this.data.delete(key);
  }

  // Copia os valores para um array.
  findAll(): V[] {
    return [...this.data.values()];
  }

  // Consulta a quantidade de pares.
  size(): number {
    return this.data.size;
  }
}