export class AcademicResultCache<K, V>{
    private readonly entries = new Map<K,V>();
    private hints=0;
    private misses=0;

    get(key: K): V | undefined{
        const value = this.entries.get(key);
        if(value !== undefined){
            this.hints++;
            return value;
        }
        this.misses++;
        return undefined;
    }
    set(key: K, value: V): void{
        this.entries.set(key,value);
    }
    has(key: K): boolean {
    return this.entries.has(key);
    }

    invalidate(key: K): boolean {
        return this.entries.delete(key);
    }

    clear(): void {
        this.entries.clear();
    }

    getMetrics(){
        return{
            hits: this.hints,
            misses: this.misses,
            entries: this.entries.size,
        };
    }
}