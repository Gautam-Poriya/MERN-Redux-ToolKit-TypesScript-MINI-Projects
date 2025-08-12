import  { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../../store'
import { toggleTheme } from './ThemeSlice'

export default function Theme() {
  const mode = useSelector((state: RootState) => state.theme.mode)
  const dispatch = useDispatch()

  useEffect(() => {
    if (mode === 'dark') {
      document.documentElement.classList.add('bg-black')
    } else {
      document.documentElement.classList.remove('bg-black')
    }
  }, [mode])

  return (
    <div className="p-6">
      <button
        onClick={() => dispatch(toggleTheme())}
        className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
      >
        Toggle to {mode === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  )
}