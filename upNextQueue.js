const Song = require('./song');

class Node {
    constructor(song) {
        this.song = song;
        this.next = null;
    }
}

class UpNextQueue {
    constructor() {
        this.head = null;
        this.tail = null;
        this._size = 0;
    }

    enqueue(song) {
        const node = new Node(song);
        
        if (this.isEmpty()) {
            this.head = node;
            this.tail = node;
        } else {
            this.tail.next = node;
            this.tail = node;
        }
        
        this._size++;
        return this;
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const removed = this.head;
        this.head = this.head.next;
        
        if (this.head === null) {
            this.tail = null;
        }
        
        removed.next = null;
        this._size--;
        
        return removed.song;
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.head.song;
    }

    size() {
        return this._size;
    }

    isEmpty() {
        return this._size === 0;
    }
}

// const queue = new UpNextQueue();

// console.log("=== Test UpNextQueue ===");
// console.log("Initial isEmpty:", queue.isEmpty());
// console.log("Initial size:", queue.size());

// queue.enqueue(new Song("Song A", "Artist 1", 180));
// queue.enqueue(new Song("Song B", "Artist 2", 210));
// queue.enqueue(new Song("Song C", "Artist 3", 195));
// queue.enqueue(new Song("opera mini", "loseyi", 304, "Afrobeats"));

// console.log("\nAfter enqueuing 4 songs:");
// console.log("Size:", queue.size());
// console.log("isEmpty:", queue.isEmpty());
// console.log("Peek:", queue.peek());

// const first = queue.dequeue();
// console.log("\nAfter dequeue:");
// console.log("Removed:", first);
// console.log("Size:", queue.size());
// console.log("Peek:", queue.peek());

// const second = queue.dequeue();
// console.log("Removed:", second);
// console.log("Size:", queue.size());

// const third = queue.dequeue();
// console.log("Removed:", third);
// console.log("Size:", queue.size());
// console.log("isEmpty:", queue.isEmpty());

// const fourth = queue.dequeue();
// console.log("Removed:", fourth);
// console.log("Size:", queue.size());
// console.log("isEmpty:", queue.isEmpty());

// const empty = queue.dequeue();
// console.log("\nDequeue from empty:", empty);

module.exports = UpNextQueue;