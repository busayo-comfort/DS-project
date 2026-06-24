const Song = require('./song');

 function isPalindrone(str){
    let convertedStr = str.split("").reverse().join("") 
    return str === convertedStr
}
console.log(isPalindrone("dad"));

function capitalizeTitle(str){
    let capitalized = str[0].toUpperCase() + str.slice(1)
    return capitalized
}
console.log(capitalizeTitle("bussy"));

function sumDurations(arr){
    let sum = 0
    for(let i = 0; i < arr.length; i++){
        sum += arr[i].duration
    }
    return sum
} 
let arr1 = [
    {
        name: 'sola',
        duration: 300
    },
    {
        name: 'bola',
        duration: 298
    },
]
console.log(sumDurations(arr1));

function findLongestSong(arr) {
  if (arr.length === 0) {
    return null;
  }

  let longest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i].duration > longest.duration) {
      longest = arr[i];
    }
  }

  return longest;
}
const songs = [
  new Song("Essence", "Wizkid", 204, "Afrobeats"),
  new Song("Calm Down", "Rema", 239, "Afrobeats"),
  new Song("Soweto", "Victony", 180, "Afrobeats"),
  new Song("mofe", "Victony", 768, "giggy"),
];
console.log(findLongestSong(songs).title);

module.exports ={ 
    isPalindrone,
     capitalizeTitle,
     sumDurations, findLongestSong
    }