import { QueueContract } from "../collections/QueueContract";

export class UndirectedGraph<V> {
  private readonly adjacency = new Map<V, Set<V>>();

  addVertex(vertex: V): void {
    if (!this.adjacency.has(vertex)) {
      this.adjacency.set(vertex, new Set<V>());
    }
  }

  addEdge(a: V, b: V): void {
    this.addVertex(a);
    this.addVertex(b);
    this.adjacency.get(a)!.add(b);
    this.adjacency.get(b)!.add(a);
  }

  hasVertex(vertex: V): boolean {
    return this.adjacency.has(vertex);
  }


  neighbors(vertex: V): Iterable<V> {
    return this.adjacency.get(vertex) ?? [];
  }


  breadthFirst(start: V, queue: QueueContract<V>): V[] {
    if (!this.hasVertex(start)) {
      return [];
    }

    const visited = new Set<V>();
    const order: V[] = [];

    visited.add(start);
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue()!;
      order.push(current);

      for (const neighbor of this.neighbors(current)) {
        if (visited.has(neighbor)) {
          continue;
        }
        visited.add(neighbor);
        queue.enqueue(neighbor);
      }
    }

    return order;
  }

  shortestUnweightedPath(start: V, target: V, queue: QueueContract<V>): V[] | null {
    if (!this.hasVertex(start) || !this.hasVertex(target)) {
      return null;
    }

    const visited = new Set<V>();

    const parent = new Map<V, V | null>();

    visited.add(start);
    parent.set(start, null);
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue()!;


      if (current === target) {
        const path: V[] = [];
        let step: V | null = target;
        while (step !== null) {
          path.unshift(step);
          step = parent.get(step) ?? null;
        }
        return path;
      }

      for (const neighbor of this.neighbors(current)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          parent.set(neighbor, current);
          queue.enqueue(neighbor);
        }
      }
    }

    return null;
  }
}