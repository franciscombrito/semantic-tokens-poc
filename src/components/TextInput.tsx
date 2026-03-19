interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function TextInput({ label, id, className = '', ...props }: TextInputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-input-label">
        {label}
      </label>
      <input
        id={inputId}
        className="px-3 py-2 rounded-lg text-sm bg-input-bg text-input-text border border-input-border placeholder:text-input-placeholder focus:outline-none focus:ring-2 focus:ring-focus-ring focus:border-input-border-focus transition-colors"
        {...props}
      />
    </div>
  )
}
