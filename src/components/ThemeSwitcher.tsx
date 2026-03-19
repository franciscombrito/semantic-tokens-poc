import { useTheme, type Theme } from '../context/ThemeContext'

const themes: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'brand-alt', label: 'Brand Alt' },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="inline-flex rounded-lg border border-border-default overflow-hidden">
      {themes.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          className={`
            px-4 py-2 text-sm font-medium transition-colors cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-inset focus:ring-focus-ring
            ${theme === value
              ? 'bg-action-primary text-action-primary-text'
              : 'bg-bg-surface text-text-secondary hover:text-text-primary hover:bg-bg-surface-raised'
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
