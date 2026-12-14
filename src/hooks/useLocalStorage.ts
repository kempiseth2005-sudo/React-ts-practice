import { useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

// A custom hook: generic <T> means it works for any serializable type.
// Usage: const [value, setValue] = useLocalStorage<string[]>('key', [])
function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  // Lazy initializer: reads localStorage only on first render, not every render.
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? (JSON.parse(stored) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
