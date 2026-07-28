import LinkedList from "./linkedList.js";

class HashMap {
    constructor() {
        this.load = 0.75;
        this.capacity = 16;
        this.currCapacity = 0;
        this.bucket = [];
        for (let i = 0; i < this.capacity; ++i) {
            const ll = new LinkedList();
            this.bucket.push(ll);
        }
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        const hashCode = this.hash(key);

        const l = this.bucket[hashCode].size();
        for (let i = 0; i < l; ++i) {
            if (this.bucket[hashCode].at(i)[0] == key) {
                this.bucket[hashCode].insertAt(i, [key, value]);
                this.bucket[hashCode].removeAt(i+1);
                return;
            }
        }

        this.bucket[hashCode].append([key, value]);
        this.currCapacity++;
       
        
        if (this.isOverload()) {
            this.resize();
        }
    }

    get(key) {
        const hashCode = this.hash(key);

        const l = this.bucket[hashCode].size();
        for (let i = 0; i < l; ++i) {
            if (this.bucket[hashCode].at(i)[0] == key) {
                return this.bucket[hashCode].at(i)[1];
            }
        }

        return null;
    }

    isOverload() {
        return (this.currCapacity / this.capacity) > this.load;
    }

    has(key) {
        const hashCode = this.hash(key);

        const l = this.bucket[hashCode].size();
        for (let i = 0; i < l; ++i) {
            if (this.bucket[hashCode].at(i)[0] == key) {
                return true;
            }
        }

        return false;
    }

    remove(key) {
        const hashCode = this.hash(key);

        const l = this.bucket[hashCode].size();
        for (let i = 0; i < l; ++i) {
            if (this.bucket[hashCode].at(i)[0] == key) {
                this.bucket[hashCode].removeAt(i);
                return true;
            }
        }

        return false;
    }

    length() {
        return this.currCapacity;
    }

    resize() {
        const data = this.entries();
        this.capacity = this.capacity * 2;
        this.bucket = [];
        this.currCapacity = 0;
        for (let i = 0; i < this.capacity; ++i) {
            const ll = new LinkedList();
            this.bucket.push(ll);
        }
        for (const [key, value] of data) {
            this.set(key, value);
        }
    }

    clear() {
        const resetCapacity = 16;
        this.capacity = resetCapacity;
        this.bucket = [];
        this.currCapacity = 0;
        for (let i = 0; i < this.capacity; ++i) {
            const ll = new LinkedList();
            this.bucket.push(ll);
        }
    }

    keys() {
        const res = [];
        for (let i = 0; i < this.capacity; ++i) {
            if (this.bucket[i].head) {
                const l = this.bucket[i].size();

                for (let j = 0; j < l; ++j) {
                    res.push(this.bucket[i].at(j)[0]);
                }
            }
        }
        return res;
    }

    values() {
        const res = [];
        for (let i = 0; i < this.capacity; ++i) {
            if (this.bucket[i].head) {
                const l = this.bucket[i].size();

                for (let j = 0; j < l; ++j) {
                    res.push(this.bucket[i].at(j)[1]);
                }
            }
        }
        return res;
    }

    entries() {
        const res = [];
        for (let i = 0; i < this.capacity; ++i) {
            if (this.bucket[i].head) {
                const l = this.bucket[i].size();

                for (let j = 0; j < l; ++j) {
                    res.push(this.bucket[i].at(j));
                }
            }
        }
        return res;
    }
}

export default HashMap;