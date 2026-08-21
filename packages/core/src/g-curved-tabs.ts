export type GTabItem = {
  /** A stable value used to identify the tab. */
  value: string;
  /** Text exposed to sighted users and assistive technology. */
  label: string;
  /** Prevents activation when true. */
  disabled?: boolean;
};

/** GCurvedTabs has a deliberately fixed two-item geometry. */
export type GCurvedTabItems = readonly [GTabItem, GTabItem];

export type TabTransitionCallbacks = {
  /** Runs after the first animation frame, starting the neutral bridge state. */
  onNeutralize: () => void;
  /** Runs halfway through, while both sides have the same rectangular shape. */
  onSelect: () => void;
  /** Runs when the second animation phase is complete. */
  onFinish: () => void;
};

/**
 * Starts the two-phase Tabs animation without accessing browser globals at import time.
 * It returns a cancellation function that must be called when the owning component unmounts.
 */
export function startTabTransition(
  duration: number,
  callbacks: TabTransitionCallbacks,
): () => void {
  const total = Number.isFinite(duration) && duration >= 0 ? duration : 500;
  const firstPhase = Math.floor(total / 2);
  const secondPhase = total - firstPhase;
  let cancelled = false;
  let firstTimer: ReturnType<typeof setTimeout> | undefined;
  let secondTimer: ReturnType<typeof setTimeout> | undefined;

  // A timer deliberately replaces requestAnimationFrame so SSR imports stay safe.
  const frameTimer = setTimeout(() => {
    if (cancelled) return;
    callbacks.onNeutralize();
    firstTimer = setTimeout(() => {
      if (cancelled) return;
      callbacks.onSelect();
      secondTimer = setTimeout(() => {
        if (!cancelled) callbacks.onFinish();
      }, secondPhase);
    }, firstPhase);
  }, 16);

  return () => {
    cancelled = true;
    if (frameTimer) clearTimeout(frameTimer);
    if (firstTimer) clearTimeout(firstTimer);
    if (secondTimer) clearTimeout(secondTimer);
  };
}
