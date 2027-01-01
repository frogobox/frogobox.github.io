// Invisible to people and screen readers. /api/contact drops anything that fills it in.
export default function Honeypot() {
  return (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute left-[-9999px] h-px w-px"
    />
  );
}
