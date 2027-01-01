export default function Emblem({ className = "" }: { className?: string }) {
  return <span className={`emblem ${className}`} aria-hidden="true" />;
}
