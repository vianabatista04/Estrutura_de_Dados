/**
 * Implementação de Fila usando fila ingênua com shift.
 * 
 * NOTA DE DESEMPENHO:
 * -enqueue: O(1)
 * -dequeue: O(n) : A cada remoção, o JS precisa reorganizar todos os índices, deixando lento.
 * 
 */

import { Queue } from "./Queue";

export class ShiftQueue<T> implements Queue<T>{
    private itens: T[] = [];

    enqueue(item: T): void {
        this.itens.push(item);
    }

    dequeue(): T | undefined{
        return this.itens.shift();
    }

    front(): T | undefined{
        return this.itens[0];
    }

    isEmpty(): boolean{
        return this.itens.length === 0;
    }

    size(): number{
        return this.itens.length;
    }
}