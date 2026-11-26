// Cat at the Window. Songs: CC0 1.0 (see songs/LICENSE), made with Suno.
// The songs the page offers, in this order. `beat` is what beats.js measured for each song, stored so
// a visitor's device can start the song at once. A song listed without `beat` is measured when it is
// first played (that needs the page served over http, not opened from a file).
window.CAT_SONGS = [
  { name: 'Song 1', src: 'songs/song-1.mp3', type: 'audio/mpeg',
    beat: { bpm: 174.308, period: 0.3442182802854717, offset: 0.18771910560278604, drop: 39.1, bar: 1, bar0: 39.08438477786109 } },
  { name: 'Song 2', src: 'songs/song-2.mp3', type: 'audio/mpeg',
    beat: { bpm: 127.352, period: 0.47113512155286136, offset: 0.079030545652103, drop: 0, bar: 1, bar0: 0.5501656672049644 } },
];
