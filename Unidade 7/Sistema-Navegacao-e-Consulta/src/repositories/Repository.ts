// Define as operações mínimas do repositório.
export interface Repository<K, V> {
  // Salva ou substitui um valor pela chave.
  save(key: K, value: V): void;
  // Busca um valor e representa ausência com undefined.
  findById(key: K): V | undefined;
  // Informa se uma chave existe.
  has(key: K): boolean;
  // Remove uma entrada e informa o resultado.
  delete(key: K): boolean;
  // Retorna todos os valores em um novo array.
  findAll(): V[];
  // Informa a quantidade de entradas.
  size(): number;
}