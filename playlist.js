const Song = require("./song");

class Node{
    constructor(val){
        this.val = val;
        this.next = null;
    }
}
class Playlist{
    constructor(){
        this.head = null;   
        this.tail = null;  
        this.length = 0;  
    } 

    // add song to the end of the playlist
    // Big 0 = Time Complexity: O(1)
    addSong(song){
        const newSong = new Node(song);
        if(!this.head){
            this.head = newSong;
            this.tail = newSong;
        } else {
            this.tail.next = newSong;
            this.tail = newSong;
        }
        this.length++;
    }
    // add song to the front of the playlist
    // big 0 = Time Complexity: O(1)
    addToFront(song){
        const newHead = new Node(song);
         if(!this.head){
            this.head = newHead;
            this.tail = newHead;
        } else {
            newHead.next = this.head;
            this.head = newHead;
        }
    }

    // insert song at a specific index in the playlist
    // big 0 = Time Complexity: O(n)
    insertAt(index, song){
        if(index < 0 || index > this.length) return null;
        if(index === 0) return this.addToFront(song);
        if(index === this.length) return this.addSong(song);

        const songToInsert = new Node(song);
        let current = this.head;
        for(let i = 0; i < index - 1; i++){ 
            current = current.next;
        }
        songToInsert.next = current.next;
        current.next = songToInsert;
    }
    // remove at index
    removeAt(index){
        if(index < 0 || index >= this.length) return null;
        if(index === 0) {
            const removedSong = this.head;
            this.head = this.head.next;
            this.length--;
            return removedSong.val;
        }
        let current = this.head;
        for(let i = 0; i < index - 1; i++){
            current = current.next;
        }
        const removedSong = current.next; 
        current.next = removedSong.next;
        this.length--;
        return removedSong.val;
    }
    getSongAt(index){
      if(index < 0 || index >= this.length) return null;
      if(index === 0) return this.head.val;

      let current = this.head;
        for(let i = 0; i < index - 1; i++){
            current = current.next;
        }
        return current.song       
    }
     reverse() {
    let prev = null;
    let current = this.head;

    while (current) {
      const next = current.next;

      current.next = prev;
      prev = current;
      current = next;
    }

    this.head = prev;
  }

   toArray() {
    const songs = [];
    let current = this.head;

    while (current) {
      songs.push(current.song);
      current = current.next;
    }

    return songs;
  }

}

// const myPlaylist = new Playlist();
// myPlaylist.addSong(new Song('berry', 'joe', 287, 'highlife'))
// myPlaylist.addSong(new Song('berry', 'joe', 287, 'highlife'))
// console.log(myPlaylist);


module.exports = Playlist