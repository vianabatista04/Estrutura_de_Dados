/**
 * Contratro genérico da Pilha (LIFO - Last in, First Out).
 */

export interface Stack<T>{
    push(item: T): void;
    pop(): T | undefined;
    peek(): T | undefined;
    isEmpty(): boolean;
    size(): number;

}