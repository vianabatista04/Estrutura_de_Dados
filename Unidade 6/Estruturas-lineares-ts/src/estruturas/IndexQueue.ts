/**
 * Implementação de Fila usando fila eficiente por índices (inicio e fim).
 * 
 * ANÁLISE DE COMPLEXIDADE:
 * -enqueue: O(1): Insere no final do array.
 * -dequeue: O(1): Remove usando o índice sem precisar reorganizar elementos.
 */

import { Queue } from "./Queue";

export class IndexQueue<T> implements Queue<T>{
    private itens: (T | undefined)[] = [];
    private inicio = 0;
    private fim = 0;

    enqueue(item: T): void{
        this.itens[this.fim] = item;
        this.fim++;
    }

    dequeue(): T | undefined{
        if (this.isEmpty()){
            return undefined;
        }
        const item = this.itens[this.inicio];
        this.itens[this.inicio] = undefined;
        this.inicio++;
        return item;
    }

    front(): T | undefined{
        if (this.isEmpty()){
            return undefined;
        }
        return this.itens[this.inicio];
    }

    isEmpty(): boolean {
        return this.fim === this.inicio;
    }

    size(): number{
        return this.fim - this.inicio;
    }

}