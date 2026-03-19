interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base = 'px-5 py-2.5 rounded-lg font-medium text-sm cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-focus-ring'

  const variants = {
    primary: 'bg-action-primary text-action-primary-text hover:bg-action-primary-hover',
    secondary: 'bg-action-secondary text-action-secondary-text border border-action-secondary-border hover:bg-action-secondary-hover',
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
