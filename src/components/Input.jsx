export default function Input({
  label,
  id,
  type = 'text',
  placeholder,
  helperText,
  error,
  value,
  onChange,
  className = '',
  ...rest
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`flex flex-col gap-1.5 text-left ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="font-mono text-xs uppercase tracking-wide text-[var(--muted)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`px-3 py-2.5 rounded-md bg-[var(--panel)] text-[var(--ink)] border outline-none text-sm
          placeholder:text-[var(--muted)] focus:ring-2 focus:ring-[var(--amber)]/40
          ${error ? 'border-red-500' : 'border-[var(--border)] focus:border-[var(--amber)]'}`}
        {...rest}
      />
      {error ? (
        <span className="text-xs text-red-500">{error}</span>
      ) : helperText ? (
        <span className="text-xs text-[var(--muted)]">{helperText}</span>
      ) : null}
    </div>
  );
}
