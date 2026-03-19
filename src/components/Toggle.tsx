import { useState } from 'react'

interface ToggleProps {
  label: string
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
}

export function Toggle({ label, defaultChecked = false, onChange }: ToggleProps) {
  const [checked, setChecked] = useState(defaultChecked)

  const handleToggle = () => {
    const next = !checked
    setChecked(next)
    onChange?.(next)
  }

  return (
    <label className="inline-flex items-center gap-3 cursor-pointer">
      <button
        role="switch"
        aria-checked={checked}
        onClick={handleToggle}
        className={`
          relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors
          focus:outline-none focus:ring-2 focus:ring-focus-ring
          ${checked ? 'bg-toggle-active-track' : 'bg-toggle-inactive-track'}
        `}
      >
        <span
          className={`
            inline-block h-5 w-5 rounded-full bg-toggle-knob shadow-sm
            transition-transform duration-200 mt-0.5
            ${checked ? 'translate-x-5.5 ml-0' : 'translate-x-0.5'}
          `}
        />
      </button>
      <span className="text-sm text-text-primary">{label}</span>
    </label>
  )
}
