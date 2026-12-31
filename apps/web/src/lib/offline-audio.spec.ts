import { describe, expect, it } from 'vitest';
import { getOfflineAudioUrl } from './offline-audio';

describe('offline audio routing', () => {
  it('uses a same-origin service-worker route for cached remote audio', () => {
    const url = 'https://audio.example/episode.mp3?token=one';
    expect(getOfflineAudioUrl(url)).toBe('/__offline_audio__?url=https%3A%2F%2Faudio.example%2Fepisode.mp3%3Ftoken%3Done');
  });
});
