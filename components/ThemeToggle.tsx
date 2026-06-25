import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const classList = document.documentElement.classList
    if (dark) classList.add('dark')
    else classList.remove('dark')
  }, [dark])

  return (
    <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="px-3 py-2 bg-gray-800 rounded">
      {dark ? 'Dark' : 'Light'}
    </button>
  )
}
