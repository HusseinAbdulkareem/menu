const FLASH_INTERVAL_MS = 1000;

let originalTitle: string | null = null;
let intervalId: ReturnType<typeof setInterval> | null = null;
let showingAlert = false;
let lastCount = 0;

function buildAlertTitle(count: number): string {
  return `(${count}) New Table Request`;
}

/** Starts/stops flashing the tab title based on how many requests are pending. */
export function syncTitleWithPendingCount(count: number): void {
  if (typeof document === "undefined") return;

  if (count <= 0) {
    stopTitleFlash();
    return;
  }

  lastCount = count;
  if (intervalId) return;

  originalTitle = document.title;
  intervalId = setInterval(() => {
    showingAlert = !showingAlert;
    document.title = showingAlert ? buildAlertTitle(lastCount) : (originalTitle ?? document.title);
  }, FLASH_INTERVAL_MS);
}

export function stopTitleFlash(): void {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  if (originalTitle !== null) {
    document.title = originalTitle;
    originalTitle = null;
  }
  showingAlert = false;
  lastCount = 0;
}
