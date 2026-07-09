const HistoryStack = require("./historyStack");
const Player = require("./player");
const Playlist = require("./playlist");
const Song = require("./song");
const SongLibrary  = require("./songLibrary");
const UpNextQueue = require("./upNextQueue");

const hitSongs = new SongLibrary()
//8 song objects
const berry = new Song('berry', 'joe', 287, 'highlife')
const gratitude = new Song('gratitude', 'Asake', 345, 'Afrobeats')
const chanel = new Song('Chanel', 'Asake', 462, 'Afrobeats')
const meters = new Song('100 meters', 'Joeboy', 293, 'Afrobeats')
const already = new Song('Already', 'Buju ft Sarz', 328, 'hip hop');
const amma = new Song('I love you', 'Amma', 501, 'Afrobeats');
const tornado = new Song('Tornado', 'Ayra star', 245, 'Afrobeats');
const odumodu = new Song('Industry Machine', 'Odumodu', 431, 'Afrobeats')

// Add songs to the song library
hitSongs.addSong(gratitude)
hitSongs.addSong(chanel)
hitSongs.addSong(meters);
hitSongs.addSong(already)
hitSongs.addSong(amma)
hitSongs.addSong(tornado)
hitSongs.addSong(odumodu)

//create a playlist with 5 of the songs
const myPlaylist = new Playlist()
myPlaylist.addSong(gratitude)
myPlaylist.addSong(chanel)
myPlaylist.addSong(already)
myPlaylist.addSong(amma)
myPlaylist.addSong(tornado)

//load the playlist into the player
const songPlayer = new Player();
songPlayer.loadPlaylist(myPlaylist);

 //5. `play()`, `next()`, `next()`, `previous()` — print what's happening each step. 
console.log(songPlayer.play());
console.log(songPlayer.next());
console.log(songPlayer.next());
console.log(songPlayer.previous());

//Enqueue 2 songs into the `UpNextQueue`
const newQueue = new UpNextQueue();
console.log( newQueue.enqueue(odumodu));
console.log( newQueue.enqueue(meters));

//dequeue one and play it (push to history)
console.log('dequeue test----');

const dequeue1 = newQueue.dequeue(meters);
songPlayer.play()
console.log(dequeue1);
// 8. Print the `HistoryStack` and `UpNextQueue` at the end. 
console.log("\n=== FINAL STATE ===");
console.log(`Current song: ${songPlayer.currentSong().title}`);

// Display HistoryStack
console.log("\n History Stack (Recently Played):");
if (songPlayer.getHistory().length === 0) {
    console.log("   (empty)");
} else {
    console.log(`   Size: ${songPlayer.getHistory().length}`);
    let node = songPlayer.getHistory().songs[songPlayer.getHistory().length - 1]; // Top of stack
    console.log(`   Top (most recent): ${node?.title || "none"}`);
}

// Display UpNextQueue
songPlayer.queue.enqueue(amma);
songPlayer.queue.enqueue(already);
console.log("\n Up Next Queue:");
if (songPlayer.queue.isEmpty()) {
    console.log("   (empty)");
} else {
    console.log(`   Size: ${songPlayer.queue.size()}`);
    const nextSong = songPlayer.queue.peek();
    console.log(`   Next to play: ${nextSong?.title || "none"}`);
}
