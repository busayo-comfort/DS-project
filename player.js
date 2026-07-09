const Song = require('./song');
const HistoryStack = require('./historyStack');
const DoublyLinkedList = require('./doubleLinkedList');
const UpNextQueue = require('./upNextQueue');

class Player {
    constructor() {
        this.dll = null;            // DoublyLinkedList (converted from Playlist)
        this.current = null;        // Current playing position pointer
        this.history = new HistoryStack();  // Recently played songs
        this.queue = new UpNextQueue();  // UpNextQueue for upcoming songs
    }

    // O(n) - Convert singly linked Playlist to doubly linked list structure
    loadPlaylist(playlist) {
        if (!playlist.head) {
            throw new Error(" Cannot load empty playlist. Add songs to start playing.");
        }
        this.dll = new DoublyLinkedList();

        let sllNode = playlist.head;
        
        while (sllNode) {
            // Append song to DoublyLinkedList
            this.dll.append(sllNode.val);
            sllNode = sllNode.next;
        }

        // Set current to head of doubly linked list
        this.current = this.dll.head;

        console.log(` Loaded playlist with ${this.dll.length} song(s)`);
        return this;
    }

    // O(1) - Display current song and add to history
    play() {
        if (!this.current) {
            throw new Error(" No playlist loaded, add songs.");
        }

        const currentSong = this.current.song;
        console.log(` Now Playing: ${currentSong.title} by ${currentSong.artist}`);
        this.history.push(currentSong);
        
        return currentSong;
    }

    // O(1) - Move to next song (circular - wraps to head if at tail)
    next() {
        if (!this.current || !this.dll) {
            throw new Error(" No playlist loaded.");
        }

        if (this.current.next) {
            this.current = this.current.next;
        } else {
            // At tail, wrap around to head (circular)
            this.current = this.dll.head;
            console.log(" Wrapped to beginning of playlist");
        }

        return this.current.song;
    }

    // O(1) - Move to previous song (circular - wraps to tail if at head)
    previous() {
        if (!this.current || !this.dll) {
            throw new Error("No playlist loaded. Use loadPlaylist() first.");
        }

        if (this.current.prev) {
            this.current = this.current.prev;
        } else {
            // At head, wrap around to tail (circular)
            this.current = this.dll.tail;
            console.log(" Wrapped to end of playlist");
        }

        return this.current.song;
    }

    // O(1) - Return current song without playing
    currentSong() {
        if (!this.current) {
            return null;
        }
        return this.current.song;
    }

    // O(1) - Get history stack
    getHistory() {
        return this.history;
    }
}

module.exports = Player;