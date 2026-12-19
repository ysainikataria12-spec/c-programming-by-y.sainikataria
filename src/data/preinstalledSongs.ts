export interface AudioTrack {
  id: string;
  seqName: string; // Sequential: "Song 1", "Song 2", ...
  title: string;
  artist: string;
  album: string;
  originalFileName: string;
  source: 'preinstalled' | 'local';
  url: string;
  durationSec?: number;
  coverAccent: string;
}

/**
 * Built-in static audio library bundled inside public/songs/
 * so every track plays reliably offline and on GitHub Pages
 * with zero external cloud or Drive dependencies.
 */
export const PREINSTALLED_SONG_LIBRARY: AudioTrack[] = [
  {
    id: 'song-1',
    seqName: 'Song 1',
    title: '5-7 Mashup',
    artist: 'Karan Aujla · Sidhu Moose Wala · Navaan Sandhu',
    album: 'New Punjabi Song 2026',
    originalFileName: 'song-1.ogg',
    source: 'preinstalled',
    url: './songs/song-1.ogg',
    coverAccent: '#2f49b8',
  },
  {
    id: 'song-2',
    seqName: 'Song 2',
    title: 'Ashke',
    artist: 'Karan Aujla',
    album: 'Aujla Szn 1 (2026)',
    originalFileName: 'song-2.ogg',
    source: 'preinstalled',
    url: './songs/song-2.ogg',
    coverAccent: '#c9413e',
  },
  {
    id: 'song-3',
    seqName: 'Song 3',
    title: 'GTA 6 - Flower In A Hurricane (Theme Song)',
    artist: 'GTA 6 Soundtrack',
    album: 'Vice City Theme',
    originalFileName: 'song-3.ogg',
    source: 'preinstalled',
    url: './songs/song-3.ogg',
    coverAccent: '#b83260',
  },
  {
    id: 'song-4',
    seqName: 'Song 4',
    title: 'Hukum Reloaded (Hindi)',
    artist: 'Anirudh Ravichander',
    album: 'Rajini The Jailer 2',
    originalFileName: 'song-4.ogg',
    source: 'preinstalled',
    url: './songs/song-4.ogg',
    coverAccent: '#b55d12',
  },
  {
    id: 'song-5',
    seqName: 'Song 5',
    title: 'I Really Do',
    artist: 'Karan Aujla · Ikky · Aveera',
    album: 'Latest Punjabi Songs 2025',
    originalFileName: 'song-5.ogg',
    source: 'preinstalled',
    url: './songs/song-5.ogg',
    coverAccent: '#1f7a5c',
  },
  {
    id: 'song-6',
    seqName: 'Song 6',
    title: 'Straight Up',
    artist: 'Karan Aujla · Mxrci',
    album: 'Aujla Szn 1',
    originalFileName: 'song-6.ogg',
    source: 'preinstalled',
    url: './songs/song-6.ogg',
    coverAccent: '#6c3fb5',
  },
  {
    id: 'song-7',
    seqName: 'Song 7',
    title: 'Winning Speech',
    artist: 'Karan Aujla · Mxrci',
    album: 'Latest Punjabi Songs 2024',
    originalFileName: 'song-7.ogg',
    source: 'preinstalled',
    url: './songs/song-7.ogg',
    coverAccent: '#1a56a8',
  },
];
