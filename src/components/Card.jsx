function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-lg border border-[var(--border)] bg-[var(--panel)] overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ eyebrow, title, className = '' }) {
  return (
    <div className={`px-5 pt-5 pb-3 ${className}`}>
      {eyebrow && (
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--amber)]">
          {eyebrow}
        </span>
      )}
      {title && (
        <h4 className="font-display font-semibold text-lg mt-1">{title}</h4>
      )}
    </div>
  );
};

Card.Body = function CardBody({ children, className = '' }) {
  return (
    <div className={`px-5 pb-5 text-sm text-[var(--muted)] leading-relaxed ${className}`}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div
      className={`px-5 py-4 border-t border-[var(--border)] flex items-center gap-3 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
