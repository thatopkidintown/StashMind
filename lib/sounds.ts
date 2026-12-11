const audioCache = new Map<string, HTMLAudioElement>();

function getAudio(src: string): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  let audio = audioCache.get(src);
  if (!audio) {
    audio = new Audio(src);
    audio.preload = "auto";
    audioCache.set(src, audio);
  }
  return audio;
}

// Preload sounds in the browser so playback is instant
if (typeof window !== "undefined") {
  [
    "/sounds/quiz-correct.mp3",
    "/sounds/quiz-wrong.mp3",
    "/sounds/lesson-pass.mp3",
    "/sounds/card-swipe.mp3",
  ].forEach((src) => {
    getAudio(src);
  });
}

function playAudio(
  src: string,
  options?: { volume?: number; maxDurationMs?: number }
) {
  const audio = getAudio(src);
  if (!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
    audio.volume =
      typeof options?.volume === "number"
        ? Math.max(0, Math.min(1, options.volume))
        : 1;
    void audio.play().catch(() => {});
    if (options?.maxDurationMs) {
      window.setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, options.maxDurationMs);
    }
  } catch {
    // ignore audio playback errors
  }
}

export function playQuizCorrect() {
  playAudio("/sounds/quiz-correct.mp3");
}

export function playQuizWrong() {
  playAudio("/sounds/quiz-wrong.mp3", { maxDurationMs: 1000 });
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate([120, 40, 120]);
  }
}

export function playLessonPass() {
  playAudio("/sounds/lesson-pass.mp3", { volume: 0.25 });
}

export function playCardSwipe() {
  playAudio("/sounds/card-swipe.mp3", { volume: 0.75 });
}
