import { QueueContract } from "./QueueContract";

export class Queue<T> implements QueueContract<T>{
    private items: T[] = [];
    
    enqueue(item: T): void{
        this.items.push(item);
    }
    dequeue(): T | undefined{
        return this.items.shift();
    }
    isEmpty(): boolean{
        return this.items.length === 0;
    }
}
