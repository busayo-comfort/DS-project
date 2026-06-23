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
}