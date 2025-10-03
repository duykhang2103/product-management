// type Node<V> = {
//   key: string;
//   value: V;
//   next: Node<V> | null;
//   insertionOrder: number; // Add insertion order tracking
// };

// export class HashMap<V = any> {
//   private buckets: Node<V>[];
//   private size: number;
//   private capacity: number;
//   private insertionCounter: number; // Track insertion order

//   constructor(capacity = 100) {
//     if (capacity <= 0) capacity = 100;
//     this.capacity = capacity;
//     this.buckets = new Array(this.capacity).fill(null);
//     this.size = 0;
//     this.insertionCounter = 0;
//   }

//   // Simple hash function for strings
//   private hash(key: string): number {
//     let hash = 0;
//     for (let i = 0; i < key.length; i++) {
//       hash = (hash << 5) - hash + key.charCodeAt(i);
//       hash |= 0; // Convert to 32bit integer
//     }
//     return Math.abs(hash) % this.capacity;
//   }

//   set(key: string, value: V): void {
//     const idx = this.hash(key);
//     let node = this.buckets[idx];

//     if (!node) {
//       this.buckets[idx] = {
//         key,
//         value,
//         next: null,
//         insertionOrder: this.insertionCounter++,
//       };
//       this.size++;
//       return;
//     }

//     // update if exists
//     let prev: Node<V> | null = null;
//     while (node) {
//       if (node.key === key) {
//         node.value = value;
//         // Don't update insertion order for existing keys
//         return;
//       }
//       prev = node;
//       node = node.next;
//     }

//     // append new
//     prev!.next = {
//       key,
//       value,
//       next: null,
//       insertionOrder: this.insertionCounter++,
//     };
//     this.size++;
//   }

//   get(key: string): V | undefined {
//     const idx = this.hash(key);
//     let node = this.buckets[idx];
//     while (node) {
//       if (node.key === key) return node.value;
//       node = node.next;
//     }
//     return undefined;
//   }

//   has(key: string): boolean {
//     return this.get(key) !== undefined;
//   }

//   delete(key: string): boolean {
//     const k = String(key);
//     const idx = this.hash(k);
//     let node = this.buckets[idx];
//     let prev: Node<V> | null = null;
//     while (node) {
//       if (node.key === k) {
//         if (prev) prev.next = node.next;
//         else this.buckets[idx] = node.next;
//         this.size--;
//         return true;
//       }
//       prev = node;
//       node = node.next;
//     }
//     return false;
//   }

//   keys(): string[] {
//     const allNodes: Node<V>[] = [];

//     // Collect all nodes
//     for (const bucket of this.buckets) {
//       let node = bucket;
//       while (node) {
//         allNodes.push(node);
//         node = node.next;
//       }
//     }

//     // Sort by insertion order and return keys
//     return allNodes
//       .sort((a, b) => a.insertionOrder - b.insertionOrder)
//       .map((node) => node.key);
//   }

//   values(): V[] {
//     const allNodes: Node<V>[] = [];

//     // Collect all nodes
//     for (const bucket of this.buckets) {
//       let node = bucket;
//       while (node) {
//         allNodes.push(node);
//         node = node.next;
//       }
//     }

//     // Sort by insertion order and return values
//     return allNodes
//       .sort((a, b) => a.insertionOrder - b.insertionOrder)
//       .map((node) => node.value);
//   }

//   getSize(): number {
//     return this.size;
//   }

//   clear(): void {
//     this.buckets = new Array(this.capacity).fill(null);
//     this.size = 0;
//     this.insertionCounter = 0;
//   }
// }

type Node<V> = {
  key: string;
  value: V;
  next: Node<V> | null;
};

export class HashMap<V = any> {
  private buckets: Array<Node<V> | null>;
  private size: number;
  private capacity: number;

  constructor(capacity = 100) {
    // prime default
    if (capacity <= 0) capacity = 100;
    this.capacity = capacity;
    this.buckets = new Array(capacity).fill(null);
    this.size = 0;
  }

  // Simple hash function for strings
  hash(key: string): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash << 5) - hash + key.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash) % this.capacity;
  }

  set(key: string, value: V): void {
    const idx = this.hash(key);
    let node = this.buckets[idx];

    if (!node) {
      this.buckets[idx] = { key, value, next: null };
      this.size++;
      return;
    }

    // update if exists
    let prev: Node<V> | null = null;
    while (node) {
      if (node.key === key) {
        node.value = value;
        return;
      }
      prev = node;
      node = node.next;
    }

    // append new
    prev!.next = { key, value, next: null };
    this.size++;
  }

  get(key: string): V | undefined {
    const idx = this.hash(key);
    let node = this.buckets[idx];

    while (node) {
      if (node.key === key) return node.value;
      node = node.next;
    }
    return undefined;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): boolean {
    const idx = this.hash(key);
    let node = this.buckets[idx];
    let prev: Node<V> | null = null;
    while (node) {
      if (node.key === key) {
        if (prev) prev.next = node.next;
        else this.buckets[idx] = node.next;
        this.size--;
        return true;
      }
      prev = node;
      node = node.next;
    }
    return false;
  }

  keys(): string[] {
    const out: string[] = [];
    for (const bucket of this.buckets) {
      let node = bucket;
      while (node) {
        out.push(node.key);
        node = node.next;
      }
    }
    return out;
  }

  values(): V[] {
    const out: V[] = [];
    for (const bucket of this.buckets) {
      let node = bucket;
      while (node) {
        out.push(node.value);
        node = node.next;
      }
    }
    return out;
  }

  getSize(): number {
    return this.size;
  }

  clear(): void {
    this.buckets = new Array(this.capacity).fill(null);
    this.size = 0;
  }
}
