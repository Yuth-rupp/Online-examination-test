interface PencilTimerProps {
  timeLeft: number; // seconds, from the server clock
  total: number;
}

/** Decorative: always show the time as text next to it. */
export default function PencilTimer({ timeLeft, total }: PencilTimerProps) {
  const percent = total > 0 ? Math.max(0, Math.min(100, (timeLeft / total) * 100)) : 0;
  return (
    <div className="pencil" data-urgent={timeLeft <= 300} aria-hidden="true">
      <div className="pencil__body" style={{ width: `calc((100% - 22px) * ${percent / 100})` }} />
      <div className="pencil__tip" />
    </div>
  );
}
