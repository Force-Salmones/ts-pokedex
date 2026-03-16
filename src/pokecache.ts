export type CacheEntry<T> = {
    createdAt: number,
    val: T,
}

export class Cache<T> {
    #cache = new Map<string, CacheEntry<T>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(num: number){
        this.#interval = num;
        this.#startReapLoop();
    }

    #reap(){
        const ref = Date.now() - this.#interval;
        let TBR = [];
        for (const [key, entry] of this.#cache){
            if (entry.createdAt < ref){
                TBR.push(key);
            }
        }
        for (const key of TBR){
            this.#cache.delete(key);
        }
    }

    #startReapLoop(){
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval)
    }

    stopReapLoop(){
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    add(key: string, val: T){
        const createdAt = Date.now();
        this.#cache.set(
            key,
            {
                createdAt,
                val,
            }
        );
    }

    #get(key: string){
        return this.#cache.get(key) ?? undefined;
    }

    get(key: string){
        return this.#get(key)?.val;
    }
}