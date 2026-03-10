import type { BoardCard } from '@/src/types/board';

const BASE_RADII: Record<BoardCard['type'], number> = {
  passage: 72,
  devotional: 88,
  prayer: 60,
  song: 68,
};

function getContentLength(card: BoardCard): number {
  const { payload } = card;
  switch (card.type) {
    case 'passage': {
      const p = payload as import('@/src/types/board').PassagePayload;
      return p.verseText.length + p.reference.length + p.themeLine.length;
    }
    case 'devotional': {
      const d = payload as import('@/src/types/board').DevotionalPayload;
      return d.title.length + d.body.length;
    }
    case 'prayer': {
      const pr = payload as import('@/src/types/board').PrayerPayload;
      return pr.prompt.length + pr.theme.length;
    }
    case 'song': {
      const s = payload as import('@/src/types/board').SongPayload;
      return s.title.length + s.artist.length + (s.album?.length ?? 0);
    }
    default:
      return 0;
  }
}

export function getBubbleRadius(card: BoardCard): number {
  const base = BASE_RADII[card.type];
  const contentLength = getContentLength(card);

  // Scale 0–24px bonus based on content length, capped at 400 chars
  const bonus = Math.min(24, Math.floor((contentLength / 400) * 24));
  return base + bonus;
}
