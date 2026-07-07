const Player = require("./player");
const Playlist = require("./playlist");
const Song = require("./song");
const SongLibrary  = require("./songLibrary");

const hitSongs = new SongLibrary()

const berry = new Song('berry', 'joe', 287, 'highlife')
const gratitude = new Song('gratitude', 'Asake', 345, 'Afrobeats')
const chanel = new Song('Chanel', 'Asake', 462, 'Afrobeats')
const meters = new Song('100 meters', 'Joeboy', 293, 'Afrobeats')
const already = new Song('Already', 'Buju ft Sarz', 328, 'hip hop');
const amma = new Song('I love you', 'Amma', 501, 'Afrobeats');
const tornado = new Song('Tornado', 'Ayra star', 245, 'Afrobeats');
const odumodu = new Song('Industry Machine', 'Odumodu', 431, 'Afrobeats')

// hitSongs.addSong(berry)
hitSongs.addSong(gratitude)
hitSongs.addSong(chanel)
hitSongs.addSong(meters);
hitSongs.addSong(already)
hitSongs.addSong(amma)
hitSongs.addSong(tornado)
hitSongs.addSong(odumodu)

const myPlaylist = new Playlist()
myPlaylist.addSong(gratitude)
myPlaylist.addSong(chanel)
myPlaylist.addSong(already)
myPlaylist.addSong(amma)
myPlaylist.addSong(tornado)

const songPlayer = new Player();
songPlayer.loadPlaylist(myPlaylist);
