import type { Item, Cargo } from './types';
import { seedItems, seedCargos } from './data/seed';

const ITEMS_KEY = 'competencias_items_v1';
const CARGOS_KEY = 'competencias_cargos_v1';

export function loadItems(): Item[] {
  try {
    const raw = localStorage.getItem(ITEMS_KEY);
    if (!raw) return seedItems;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return seedItems;
  } catch {
    return seedItems;
  }
}

export function loadCargos(): Cargo[] {
  try {
    const raw = localStorage.getItem(CARGOS_KEY);
    if (!raw) return seedCargos;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return seedCargos;
  } catch {
    return seedCargos;
  }
}

export function saveItems(items: Item[]) {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
}

export function saveCargos(cargos: Cargo[]) {
  localStorage.setItem(CARGOS_KEY, JSON.stringify(cargos));
}

export function resetAll() {
  localStorage.removeItem(ITEMS_KEY);
  localStorage.removeItem(CARGOS_KEY);
}
