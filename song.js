class Song {
  constructor(title, artist, durationInSeconds, genre) {
    this.title = title;
    this.artist = artist;
    this.duration = durationInSeconds;
    this.genre = genre;
  }

  get formattedDuration() {
    const minutes = Math.floor(this.duration / 60);
    const seconds = String(this.duration % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  describe() {
    return `${this.title} by ${this.artist} — ${this.formattedDuration} [${this.genre}]`;
  }
}


// const song = new Song("Essence", "Wizkid", 304, "Afrobeats");

// console.log(song.describe());
module.exports = Song;