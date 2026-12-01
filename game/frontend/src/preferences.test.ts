import { afterEach, describe, expect, it, vi } from 'vitest';
import { getOrCreatePlayerId } from './utils';
import { getStoredPlayerName, saveStoredPlayerName } from './player-names';

describe('storage-limited browsers', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps one player ID when storage is unavailable', () => {
    vi.stubGlobal('localStorage', undefined);
    const id = getOrCreatePlayerId();
    expect(id).toMatch(/^p-/);
    expect(getOrCreatePlayerId()).toBe(id);
  });

  it('overrides a saved name when persistent writes or removal fail', () => {
    const denied = () => { throw new Error('quota'); };
    vi.stubGlobal('localStorage', {
      getItem: () => 'old', setItem: denied, removeItem: denied,
    });
    saveStoredPlayerName('new');
    expect(getStoredPlayerName()).toBe('new');
    saveStoredPlayerName('');
    expect(getStoredPlayerName()).toBe('');
  });
});
