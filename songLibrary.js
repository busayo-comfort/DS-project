const Song = require("./song");

class SongLibrary {
  constructor() {
    this.data = {};
    this.length = 0;
  }

//   Add songs() push
// Big 0 = Time Complexity: O(1)

    addSong(song) {
        this.data[this.length] = song;
        this.length++;
    }
    // removelast() pop
    // Big 0 = Time Complexity: O(1)
    removeLast() {
        if (this.length === 0) {
            return null;
        }
        const lastSong = this.data[this.length - 1];
        delete this.data[this.length - 1];
        this.length--;
        return lastSong;
    }
    // Remove first() shift
    // Big 0 = Time Complexity: O(n)
    removeFirst() {
        if (this.length === 0) {
            return null;
        }
        const firstSong = this.data[0];
        delete this.data[0];
        this.length--;
        return firstSong;
    }
    // Add first() unshift
    // Big 0 = Time Complexity: O(n)
    addFirst(song) {
        for (let i = this.length; i > 0; i--) {
            this.data[i] = this.data[i - 1];
        }
        this.data[0] = song;
        this.length++;
    }
    // return song at index
    // Big 0 = Time Complexity: O(1)
    getAt(index){
        if (index < 0 || index >= this.length) return null;
        return this.data[index];
    }
    // rreturn the number of songs in the library
    // Big 0 = Time Complexity: O(1)
    size(){
        return this.length;
    }
    // print all songs in the library
    // Big 0 = Time Complexity: O(n)
    print(){
        for (let i = 0; i < this.length; i++) {
            console.log(this.data[i].describe());
        }
    }
}

const library = new SongLibrary();
library.addSong(new Song("Essence", "Wizkid", 304, "Afrobeats"));
library.addSong(new Song("Blinding Lights", "The Weeknd", 200, "Pop"));
library.addSong(new Song("Levitating", "Dua Lipa", 203, "Pop"));
// console.log(library);
library.print();