/**
 * Implementação de Pilha baseada em Array. 
 * 
 * COMPLEXIDADE TEMPORAL:
 * -push: O(1) amortizado(no final do array ou no topo da fila).
 * -pop: O(1) (remoção do topo/final do array)
 * -peek: O(1) (acesso direto pelo último índice)
 * -size / isEmpty: O(1)
 */

import { Stack } from "./Stack";

export class ArrayStack<T> implements Stack<T>{
    private itens: T[] = [];
    
    push(item: T): void{
        this.itens.push(item);
    }

    pop(): T | undefined{
        return this.itens.pop();
    }
    peek(): T | undefined{
        return this.itens[this.itens.length-1];
    }
    isEmpty(): boolean{
        return this.itens.length === 0;
    }

    size(): number{
        return this.itens.length;
    }
}