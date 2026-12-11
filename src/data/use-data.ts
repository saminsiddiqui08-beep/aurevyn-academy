"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { repos, type Repos } from "./repos";
import { onDataChange } from "./sync";
import type { CollectionName } from "./seed";

export type Loadable<T> = {
  data: T | undefined;
  loading: boolean;
  error: Error | null;
  reload: () => void;
};

type Options = { lazy?: boolean };

function afterIdle(run: () => void): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(run, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(run, 300);
  return () => window.clearTimeout(id);
}

export function useData<T>(
  load: (r: Repos) => Promise<T>,
  collections: CollectionName[],
  deps: unknown[] = [],
  options: Options = {},
): Loadable<T> {
  const [state, setState] = useState<{
    data: T | undefined;
    loading: boolean;
    error: Error | null;
  }>({
    data: undefined,
    loading: true,
    error: null,
  });
  const loadRef = useRef(load);
  loadRef.current = load;
  const key = collections.join(",");

  const lazy = !!options.lazy;
  const run = useCallback(() => {
    let cancelled = false;
    const go = async () => {
      if (lazy && !(await repos().db.isSeeded())) return undefined;
      return { value: await loadRef.current(repos()) };
    };
    const start = () =>
      go()
        .then((result) => {
          if (cancelled) return;
          if (!result) {
            setState((prev) => ({ ...prev, loading: false }));
            return;
          }
          const data = result.value;
          if (!cancelled) setState({ data, loading: false, error: null });
        })
        .catch((error: Error) => {
          if (!cancelled) setState((prev) => ({ ...prev, loading: false, error }));
        });
    const stopIdle = lazy ? afterIdle(() => void start()) : null;
    if (!lazy) void start();
    return () => {
      cancelled = true;
      stopIdle?.();
    };
  }, [lazy, ...deps]);

  useEffect(() => {
    const cancel = run();
    const watched = new Set(key.split(","));
    const stop = onDataChange((collection) => {
      if (collection === "*" || watched.has(collection)) run();
    });
    return () => {
      cancel();
      stop();
    };
  }, [run, key]);

  return { ...state, reload: run };
}
