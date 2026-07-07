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

    //challenge A
    //Time Complexity: O(n^2) - Bubble Sort
    sortByDuration(){
        for (let i = 0; i < this.length - 1; i++) {
            for (let j = 0; j < this.length - i - 1; j++) {
                if (this.data[j].duration > this.data[j + 1].duration) {
                    // Swap songs
                    const temp = this.data[j];
                    this.data[j] = this.data[j + 1];
                    this.data[j + 1] = temp;
                }
            }
        }
    }
    //challenge B
    //time Complexity: O(n) - Linear Search
    
    removeDuplicate(){
        const seen = []
        for(let i = 0; i < this.length; i++){
            if(seen.includes(this.data[i])) {
                // Remove the duplicate song
                delete this.data[i];
                this.length--;
            } else {
                seen.push(this.data[i]);
            }
        }
        return 
    }

    //challenge C
    isPalindrome(){
        let left = 0;
        let right = this.length - 1;
        while (left < right) {
            if (this.data[left].title !== this.data[right].title) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}

const library = new SongLibrary();
library.addSong(new Song("Essence", "Wizkid", 304, "Afrobeats"));
library.addSong(new Song("Blinding Lights", "The Weeknd", 200, "Pop"));
library.addFirst(new Song("Eyin agba", " haruna", 203, "apala"));
library.addFirst(new Song("Levitating", "Dua Lipa", 203, "Pop"));
// console.log(library);
library.print();
module.exports = SongLibrary