
class HistoryStack{
    constructor(){
        this.songs = []
        this.length = 0
    }

    push(song){
       this.songs.push(song) 
       this.length++
    }

    pop() {
        if (this.length === 0) return undefined;
        
        this.length--;
        return this.songs.splice(this.length, 1)[0];
    }

    peek(){
        if(this.length === 0) return undefined;
        return this.songs[this.length - 1];
    }
    size(){
        return this.songs.length
    }
}

// const stack = new HistoryStack();
// stack.push(10);
// stack.push(20);
// stack.push(30);

// stack.pop()
// console.log(stack.peek());  
// console.log(stack);  

module.exports = HistoryStack