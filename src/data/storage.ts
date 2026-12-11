import { createStore, del, get, set, clear, type UseStore } from "idb-keyval";

export interface StorageAdapter {
  read<T>(key: string): Promise<T | undefined>;
  write<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
}

export class IndexedDbAdapter implements StorageAdapter {
  private store: UseStore;
  constructor(database = "aurevyn-demo", table = "records") {
    this.store = createStore(database, table);
  }
  read<T>(key: string) {
    return get<T>(key, this.store);
  }
  write<T>(key: string, value: T) {
    return set(key, value, this.store);
  }
  remove(key: string) {
    return del(key, this.store);
  }
  clear() {
    return clear(this.store);
  }
}

export class MemoryAdapter implements StorageAdapter {
  private map = new Map<string, unknown>();
  async read<T>(key: string) {
    return structuredClone(this.map.get(key)) as T | undefined;
  }
  async write<T>(key: string, value: T) {
    this.map.set(key, structuredClone(value));
  }
  async remove(key: string) {
    this.map.delete(key);
  }
  async clear() {
    this.map.clear();
  }
}
