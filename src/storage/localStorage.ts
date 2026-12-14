// Generic JSON helpers over the browser localStorage.

export function readJson<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key)
    return data ? (JSON.parse(data) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}
