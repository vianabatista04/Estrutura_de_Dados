/**
 * Contratro genérico da Pilha (FIFO - First in, First Out).
 */

export interface Queue<T>{
    enqueue(item: T): void;
    dequeue(): T | undefined;
    front(): T | undefined;
    isEmpty(): boolean;
    size(): number;

}
