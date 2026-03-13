import { useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'shopping-list-theme'

export function usePersistedTheme(defaultValue = false) {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') {
      return defaultValue
    }

    const storedValue = localStorage.getItem(THEME_STORAGE_KEY)
    if (storedValue === 'dark') return true
    if (storedValue === 'light') return false

    return defaultValue
  })

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light')
  }, [darkMode])

  return {
    darkMode,
    setDarkMode,
  }
}
