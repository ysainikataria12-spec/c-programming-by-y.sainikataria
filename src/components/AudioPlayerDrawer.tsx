import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FileAudio,
  FolderOpen,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PREINSTALLED_SONG_LIBRARY, type AudioTrack } from '../data/preinstalledSongs';
import { MEDITATION_LABELS, soundEngine, type MeditationMode } from '../utils/soundEngine';

const AUDIO_STORAGE_KEY = 'ys_c_book_audio_state_v1';
const SUPPORTED_EXT_RE = /\.(mp3|wav|flac|aac|m4a|ogg|opus|webm)$/i;

type RepeatMode = 'off' | 'all' | 'one';

interface PersistedAudioState {
  trackId: string;
  volume: number;
  repeat: RepeatMode;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function parseCleanTitle(fileName: string): { title: string; artist: string } {
  const noExt = fileName.replace(/\.[^.]+$/, '').trim();
  if (noExt.includes(' - ')) {
    const [a, b] = noExt.split(' - ');
    return { title: b.trim() || noExt, artist: a.trim() || 'Local Audio' };
  }
  return { title: noExt, artist: 'Local Device' };
}

interface AudioPlayerDrawerProps {
  open: boolean;
  onClose: () => void;
  meditationMode: MeditationMode;
  onSelectMeditation: (mode: MeditationMode) => void;
  onPlayingStateChange?: (label: string | null, isPlaying: boolean) => void;
}

export const AudioPlayerDrawer: React.FC<AudioPlayerDrawerProps> = React.memo(({
  open,
  onClose,
  meditationMode,
  onSelectMeditation,
  onPlayingStateChange,
}) => {
  const [tracks, setTracks] = useState<AudioTrack[]>(PREINSTALLED_SONG_LIBRARY);
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || '{}') as Partial<PersistedAudioState>;
      const idx = PREINSTALLED_SONG_LIBRARY.findIndex((t) => t.id === saved.trackId);
      return idx >= 0 ? idx : 0;
    } catch {
      return 0;
    }
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || '{}') as Partial<PersistedAudioState>;
      return typeof saved.volume === 'number' ? Math.max(0, Math.min(1, saved.volume)) : 0.85;
    } catch {
      return 0.85;
    }
  });
  const [repeat, setRepeat] = useState<RepeatMode>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) || '{}') as Partial<PersistedAudioState>;
      return saved.repeat === 'one' || saved.repeat === 'all' ? saved.repeat : 'all';
    } catch {
      return 'all';
    }
  });
  const [activeTab, setActiveTab] = useState<'songs' | 'nature'>('songs');
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  const activeTrack = tracks[activeIndex] || tracks[0];

  // Persist audio state cleanly in localStorage
  useEffect(() => {
    if (!activeTrack) return;
    try {
      const payload: PersistedAudioState = {
        trackId: activeTrack.id,
        volume,
        repeat,
      };
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeTrack, volume, repeat]);

  // Report live playback label to parent pill
  useEffect(() => {
    if (!onPlayingStateChange) return;
    if (isPlaying && activeTrack) {
      onPlayingStateChange(`${activeTrack.seqName} · ${activeTrack.title}`, true);
    } else if (meditationMode !== 'off') {
      onPlayingStateChange(MEDITATION_LABELS[meditationMode], true);
    } else {
      onPlayingStateChange(null, false);
    }
  }, [isPlaying, activeTrack, meditationMode, onPlayingStateChange]);

  // Clean up Blob URLs on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  // Keep HTMLAudioElement volume synced
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const playTrackAt = useCallback(
    (index: number, autoStart = true) => {
      if (tracks.length === 0) return;
      const clamped = ((index % tracks.length) + tracks.length) % tracks.length;
      const nextTrack = tracks[clamped];
      setActiveIndex(clamped);
      setAudioError(null);
      if (autoStart && nextTrack) {
        soundEngine.stopMeditation();
        onSelectMeditation('off');
        const el = audioRef.current;
        if (!el) return;
        // Set src & play synchronously inside user gesture so Android Chrome & Desktop never block playback
        el.src = nextTrack.url;
        el.currentTime = 0;
        el.volume = volume;
        el.load();
        const playPromise = el.play();
        if (playPromise) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setAudioError(null);
            })
            .catch(() => {
              setIsPlaying(false);
              setAudioError('Tap Play to start audio playback');
            });
        }
      }
    },
    [tracks, volume, onSelectMeditation]
  );

  const togglePlayPause = () => {
    const el = audioRef.current;
    if (!el || !activeTrack) return;
    setAudioError(null);
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      soundEngine.stopMeditation();
      onSelectMeditation('off');
      if (!el.src || el.error) {
        el.src = activeTrack.url;
        el.load();
      }
      el.volume = volume;
      el.play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(null);
        })
        .catch(() => setAudioError('Unable to start playback for this file'));
    }
  };

  const handleEnded = () => {
    if (repeat === 'one' && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      return;
    }
    if (repeat === 'all' || activeIndex < tracks.length - 1) {
      playTrackAt(activeIndex + 1, true);
    } else {
      setIsPlaying(false);
    }
  };

  const importLocalFiles = useCallback((files: File[]) => {
    const audioFiles = files.filter(
      (f) => f.type.startsWith('audio/') || SUPPORTED_EXT_RE.test(f.name)
    );
    if (audioFiles.length === 0) {
      setAudioError('No supported audio files (MP3, WAV, FLAC, AAC, M4A, OGG) found.');
      return;
    }

    setTracks((prev) => {
      const startNum = prev.length + 1;
      const accents = ['#2f49b8', '#c9413e', '#1f7a5c', '#6c3fb5', '#b55d12', '#b83260'];
      const added: AudioTrack[] = audioFiles.map((file, idx) => {
        const url = URL.createObjectURL(file);
        objectUrlsRef.current.push(url);
        const parsed = parseCleanTitle(file.name);
        return {
          id: `local-${Date.now()}-${idx}`,
          seqName: `Song ${startNum + idx}`,
          title: parsed.title,
          artist: parsed.artist,
          album: 'Local Library',
          originalFileName: file.name,
          source: 'local',
          url,
          coverAccent: accents[(startNum + idx) % accents.length],
        };
      });
      return [...prev, ...added];
    });
    setAudioError(null);
    setActiveTab('songs');
  }, []);

  const handleOpenLocalFolder = async () => {
    // Use native File System Access API on desktop Chrome when available; fallback to webkitdirectory on Android/other browsers
    const win = window as unknown as {
      showDirectoryPicker?: () => Promise<{
        values: () => AsyncIterable<{ kind: string; name: string; getFile?: () => Promise<File> }>;
      }>;
    };
    if (typeof win.showDirectoryPicker === 'function') {
      try {
        const dirHandle = await win.showDirectoryPicker();
        const collected: File[] = [];
        for await (const entry of dirHandle.values()) {
          if (entry.kind === 'file' && entry.getFile && SUPPORTED_EXT_RE.test(entry.name)) {
            collected.push(await entry.getFile());
          }
        }
        importLocalFiles(collected);
        return;
      } catch {
        // User cancelled or blocked — do not fake files
        return;
      }
    }
    folderInputRef.current?.click();
  };

  const cycleRepeat = () => {
    setRepeat((prev) => (prev === 'all' ? 'one' : prev === 'one' ? 'off' : 'all'));
  };

  // Delete ONLY user-imported local tracks — preinstalled songs cannot be deleted!
  const handleDeleteLocalTrack = (e: React.MouseEvent, trackId: string) => {
    e.stopPropagation();
    const targetIdx = tracks.findIndex((t) => t.id === trackId);
    if (targetIdx < 0) return;
    const targetTrack = tracks[targetIdx];
    if (targetTrack.source !== 'local') return;

    URL.revokeObjectURL(targetTrack.url);
    objectUrlsRef.current = objectUrlsRef.current.filter((u) => u !== targetTrack.url);

    const nextTracks = tracks
      .filter((t) => t.id !== trackId)
      .map((t, idx) => ({
        ...t,
        seqName: `Song ${idx + 1}`,
      }));

    if (targetIdx === activeIndex) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
      setActiveIndex(Math.min(activeIndex, nextTracks.length - 1));
    } else if (targetIdx < activeIndex) {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
    setTracks(nextTracks);
  };

  return (
    <>
      {/* Persistent HTML5 Audio Engine (Continues playing smoothly in background when drawer closes!) */}
      <audio
        ref={audioRef}
        src={activeTrack?.url}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration || 0);
        }}
        onEnded={handleEnded}
        onError={() => {
          setIsPlaying(false);
          setAudioError('Could not decode track — try another song or local file.');
        }}
      />

      {/* Hidden Real Local File & Folder Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.flac,.aac,.m4a,.ogg,.opus"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files) importLocalFiles(Array.from(e.target.files));
          e.target.value = '';
        }}
      />
      <input
        ref={folderInputRef}
        type="file"
        // @ts-expect-error webkitdirectory is standard in Chromium/Android Chrome
        webkitdirectory=""
        multiple
        accept="audio/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files) importLocalFiles(Array.from(e.target.files));
          e.target.value = '';
        }}
      />

      {open && (
        <aside
          className="audio-drawer-panel"
          data-interactive="true"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="YS Audio Library Player"
        >
          <div className="adp-header">
            <div className="adp-brand">
              <Music size={15} />
              <span>YS Audio Library</span>
              <span className="adp-badge">{tracks.length} Songs</span>
            </div>
            <button type="button" className="adp-close" onClick={onClose} aria-label="Close Audio Player">
              <X size={16} />
            </button>
          </div>

          {/* Mode Tabs: Songs & Local vs Nature Meditation */}
          <div className="adp-tabs">
            <button
              type="button"
              className={`adp-tab ${activeTab === 'songs' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('songs')}
            >
              Songs &amp; Local
            </button>
            <button
              type="button"
              className={`adp-tab ${activeTab === 'nature' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('nature')}
            >
              Nature Meditation
            </button>
          </div>

          {activeTab === 'songs' ? (
            <>
              {/* Now Playing Card with Cover Art, Seek Bar, Controls & Volume */}
              {activeTrack && (
                <div className="adp-now-playing">
                  <div
                    className="adp-cover-art"
                    style={{ background: activeTrack.coverAccent }}
                  >
                    <span>{activeTrack.seqName}</span>
                  </div>
                  <div className="adp-track-meta">
                    <div className="adp-track-title">{activeTrack.title}</div>
                    <div className="adp-track-artist">{activeTrack.artist}</div>
                    <div className="adp-track-src">
                      {activeTrack.source === 'preinstalled' ? 'Preinstalled' : 'Local File'} · {activeTrack.album}
                    </div>
                  </div>
                </div>
              )}

              {/* Interactive Seek Bar */}
              <div className="adp-seek-row">
                <span>{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={duration || 1}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setCurrentTime(val);
                    if (audioRef.current) audioRef.current.currentTime = val;
                  }}
                  aria-label="Seek track position"
                />
                <span>{formatTime(duration)}</span>
              </div>

              {/* Transport Controls + Volume + Repeat */}
              <div className="adp-controls-row">
                <button type="button" onClick={cycleRepeat} title={`Repeat: ${repeat}`} aria-label={`Repeat ${repeat}`}>
                  {repeat === 'one' ? <Repeat1 size={15} /> : <Repeat size={15} style={{ opacity: repeat === 'off' ? 0.45 : 1 }} />}
                </button>
                <button type="button" onClick={() => playTrackAt(activeIndex - 1, true)} aria-label="Previous song">
                  <SkipBack size={16} />
                </button>
                <button type="button" className="adp-play-btn" onClick={togglePlayPause} aria-label={isPlaying ? 'Pause' : 'Play'}>
                  {isPlaying ? <Pause size={17} /> : <Play size={17} />}
                </button>
                <button type="button" onClick={() => playTrackAt(activeIndex + 1, true)} aria-label="Next song">
                  <SkipForward size={16} />
                </button>
                <div className="adp-vol-wrap">
                  {volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume"
                  />
                </div>
              </div>

              {audioError && <div className="adp-error">{audioError}</div>}

              {/* Real Local File & Folder Import Buttons */}
              <div className="adp-import-row">
                <button type="button" onClick={() => fileInputRef.current?.click()}>
                  <FileAudio size={13} />
                  <span>Open Local File</span>
                </button>
                <button type="button" onClick={handleOpenLocalFolder}>
                  <FolderOpen size={13} />
                  <span>Open Local Folder</span>
                </button>
              </div>

              {/* Sequential Song 1..N Tracklist (Local songs have Delete button; Preinstalled songs are protected!) */}
              <div className="adp-tracklist">
                {tracks.map((t, idx) => (
                  <div
                    key={t.id}
                    className={`adp-track-row ${idx === activeIndex ? 'is-current' : ''}`}
                  >
                    <button
                      type="button"
                      className="adp-track-item"
                      onClick={() => playTrackAt(idx, true)}
                    >
                      <span className="ati-seq" style={{ background: t.coverAccent }}>
                        {t.seqName}
                      </span>
                      <div className="ati-info">
                        <span className="ati-title">{t.title}</span>
                        <span className="ati-sub">{t.artist}</span>
                      </div>
                    </button>
                    {t.source === 'local' && (
                      <button
                        type="button"
                        className="adp-del-btn"
                        onClick={(e) => handleDeleteLocalTrack(e, t.id)}
                        title={`Delete local song: ${t.title}`}
                        aria-label={`Delete local song ${t.title}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="adp-nature-list">
              {(['rain-birds', 'forest-wildlife', 'gentle-rain', 'zen-bowl', 'off'] as MeditationMode[]).map(
                (m) => (
                  <button
                    key={m}
                    type="button"
                    className={`adp-nature-btn ${meditationMode === m ? 'is-active' : ''}`}
                    onClick={() => {
                      if (m !== 'off' && audioRef.current) {
                        audioRef.current.pause();
                        setIsPlaying(false);
                      }
                      soundEngine.startMeditation(m);
                      onSelectMeditation(m);
                    }}
                  >
                    <span>{MEDITATION_LABELS[m]}</span>
                    {meditationMode === m && <span>● Active</span>}
                  </button>
                )
              )}
            </div>
          )}
        </aside>
      )}
    </>
  );
});
