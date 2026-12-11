import type { CollectionName } from "./seed";

type Listener = (collection: CollectionName | "*") => void;

const listeners = new Set<Listener>();
let channel: BroadcastChannel | null = null;

function ensureChannel() {
  if (channel || typeof BroadcastChannel === "undefined") return;
  channel = new BroadcastChannel("aurevyn-sync");
  channel.onmessage = (event: MessageEvent<{ collection: CollectionName | "*" }>) => {
    for (const listener of listeners) listener(event.data.collection);
  };
}

export function announceChange(collection: CollectionName | "*") {
  ensureChannel();
  for (const listener of listeners) listener(collection);
  channel?.postMessage({ collection });
}

export function onDataChange(listener: Listener): () => void {
  ensureChannel();
  listeners.add(listener);
  return () => listeners.delete(listener);
}
