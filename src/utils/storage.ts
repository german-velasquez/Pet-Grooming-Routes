export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export const storageKeys = {
  activeRole: 'activeRole',
  clients: 'clients',
  pets: 'pets',
  units: 'units',
  appointments: 'appointments',
  services: 'services',
  settings: 'settings'
} as const;
