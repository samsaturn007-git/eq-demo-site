'use client';

import { useEffect, useCallback, useRef } from 'react';

interface UseAutoUpdateOptions {
  interval: number;
  enabled?: boolean;
}

export function useAutoUpdate(
  callback: () => void,
  { interval, enabled = true }: UseAutoUpdateOptions
): void {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

    const tick = () => {
      savedCallback.current();
    };

    const id = setInterval(tick, interval);
    return () => clearInterval(id);
  }, [interval, enabled]);
}

export function useRandomInterval(
  callback: () => void,
  minInterval: number,
  maxInterval: number,
  enabled: boolean = true
): void {
  const savedCallback = useRef(callback);
  const timeoutId = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const scheduleNext = useCallback(() => {
    if (!enabled) return;
    const delay = Math.random() * (maxInterval - minInterval) + minInterval;
    timeoutId.current = setTimeout(() => {
      savedCallback.current();
      scheduleNext();
    }, delay);
  }, [minInterval, maxInterval, enabled]);

  useEffect(() => {
    if (enabled) {
      scheduleNext();
    }
    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }
    };
  }, [enabled, scheduleNext]);
}
