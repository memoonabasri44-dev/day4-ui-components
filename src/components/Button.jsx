const VARIANTS = {
  primary:
    'bg-[var(--ink)] text-[var(--paper)] hover:opacity-85 border border-[var(--ink)]',
  secondary:
    'bg-transparent text-[var(--ink)] border border-[var(--border)] hover:border-[var(--ink)]',
  accent:
    'bg-[var(--amber)] text-[var(--amber-ink)] border border-[var(--amber)] hover:opacity-85',
  ghost:
    'bg-transparent text-[var(--muted)] border border-transparent hover:text-[var(--ink)]',
};

const SIZES = {
  sm: 'text-xs px-3 py-1.5',
  md: 'text-sm px-4 py-2.5',
  lg: 'text-base px-5 py-3',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`font-medium rounded-md transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
