// Node for doubly linked list
class DLLNode {
    constructor(song) {
        this.song = song;
        this.next = null;
        this.prev = null;
    }
}

// DoublyLinkedList - bidirectional traversal
class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    // O(1) - Add song to end
    append(song) {
        const node = new DLLNode(song);

        if (!this.head) {
            this.head = node;
            this.tail = node;
        } else {
            node.prev = this.tail;
            this.tail.next = node;
            this.tail = node;
        }

        this.length++;
        return this;
    }

    // O(1) - Get node at index
    getAt(index) {
        if (index < 0 || index >= this.length) return null;

        let current;
        if (index < this.length / 2) {
            // Search from head
            current = this.head;
            for (let i = 0; i < index; i++) {
                current = current.next;
            }
        } else {
            // Search from tail
            current = this.tail;
            for (let i = this.length - 1; i > index; i--) {
                current = current.prev;
            }
        }

        return current;
    }

    // O(1) - Get size
    size() {
        return this.length;
    }

    // O(1) - Check if empty
    isEmpty() {
        return this.length === 0;
    }
}

module.exports = DoublyLinkedList;