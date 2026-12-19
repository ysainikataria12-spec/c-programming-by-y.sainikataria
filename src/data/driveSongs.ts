export interface AudioTrack {
  id: string;
  seqName: string; // Sequential: "Song 1", "Song 2", ...
  title: string;
  artist: string;
  album: string;
  originalFileName: string;
  source: 'drive' | 'local';
  url: string;
  driveFileId?: string;
  durationSec?: number;
  coverAccent: string;
}

export const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1wlzzdZf3SJOts11h1I8BxUzaVaDrx_7r';

/**
 * Real songs scanned directly from the user's Google Drive "Song" folder
 * (1wlzzdZf3SJOts11h1I8BxUzaVaDrx_7r), organized sequentially as Song 1..Song 7
 * while preserving original filenames & metadata.
 */
export const DRIVE_SONG_LIBRARY: AudioTrack[] = [
  {
    id: 'drive-1',
    seqName: 'Song 1',
    title: '5-7 Mashup',
    artist: 'Karan Aujla · Sidhu Moose Wala · Navaan Sandhu',
    album: 'New Punjabi Song 2026',
    originalFileName:
      '5-7 Mashup ｜ Karan Aujla ｜ Harshal Music ｜ Sidhu Moose Wala ｜ Navaan Sandhu ｜ New Punjabi Song 2026 [-63rM58hDAU].opus',
    source: 'drive',
    url: './songs/song-1.ogg',
    driveFileId: '1bp_XWv3kIvPh9y2FkrY4OkuCIF-H8RRD',
    coverAccent: '#2f49b8',
  },
  {
    id: 'drive-2',
    seqName: 'Song 2',
    title: 'Ashke',
    artist: 'Karan Aujla',
    album: 'Aujla Szn 1 (2026)',
    originalFileName:
      'Ashke - Karan Aujla (Lyrics) ｜ Aujla Szn 1 ｜ Karan Aujla New Song ｜ Latest Punjabi Songs 2026 [W0Wj6MvOxg4].opus',
    source: 'drive',
    url: './songs/song-2.ogg',
    driveFileId: '1M_1RpCOwJjzYY4IGHUhaZkvWVBk1DM43',
    coverAccent: '#c9413e',
  },
  {
    id: 'drive-3',
    seqName: 'Song 3',
    title: 'GTA 6 - Flower In A Hurricane (Theme Song)',
    artist: 'GTA 6 Soundtrack',
    album: 'Vice City Theme',
    originalFileName: 'GTA 6  - Flower In A Hurricane (Theme Song) [rzUOHf8UXoQ].opus',
    source: 'drive',
    url: './songs/song-3.ogg',
    driveFileId: '1buISUNuJpU3yjr-Au_qdckehZKNxFbqz',
    coverAccent: '#b83260',
  },
  {
    id: 'drive-4',
    seqName: 'Song 4',
    title: 'Hukum Reloaded (Hindi)',
    artist: 'Anirudh Ravichander',
    album: 'Rajini The Jailer 2',
    originalFileName:
      'Hukum Reloaded - Hindi (From ＂Rajini The Jailer 2＂) [Ig7QYWB-qbs].opus',
    source: 'drive',
    url: './songs/song-4.ogg',
    driveFileId: '1FRJ1kURAp-QqbYTRNb7wvBHabwdJhsaD',
    coverAccent: '#b55d12',
  },
  {
    id: 'drive-5',
    seqName: 'Song 5',
    title: 'I Really Do',
    artist: 'Karan Aujla · Ikky · Aveera',
    album: 'Latest Punjabi Songs 2025',
    originalFileName:
      'I REALLY DO (MUSIC VIDEO) KARAN AUJLA｜ IKKY ｜ Aveera ｜ Latest Punjabi Songs 2025 [K9R7KcaettM].opus',
    source: 'drive',
    url: './songs/song-5.ogg',
    driveFileId: '1PkazA6TS5lAe_sl6TJ9ZumFBxupLgwYP',
    coverAccent: '#1f7a5c',
  },
  {
    id: 'drive-6',
    seqName: 'Song 6',
    title: 'Straight Up',
    artist: 'Karan Aujla · Mxrci',
    album: 'Aujla Szn 1',
    originalFileName:
      'Straight Up (Music Video) Karan Aujla ｜ Mxrci ｜ Aujla Szn 1 [78iVnV4HU9Y].opus',
    source: 'drive',
    url: './songs/song-6.ogg',
    driveFileId: '1ySfYeJeLizw8OZxQbVjJE0M6r6d4U86L',
    coverAccent: '#6c3fb5',
  },
  {
    id: 'drive-7',
    seqName: 'Song 7',
    title: 'Winning Speech',
    artist: 'Karan Aujla · Mxrci',
    album: 'Latest Punjabi Songs 2024',
    originalFileName:
      'Winning Speech (Music Video) Karan Aujla ｜ Mxrci ｜ Latest Punjabi Songs 2024 [vsWxs1tuwDk].opus',
    source: 'drive',
    url: './songs/song-7.ogg',
    driveFileId: '13aVZUGIoyc7Ibl0JD57TWfbw7o89-B6u',
    coverAccent: '#1a56a8',
  },
];
