export const metadata = {
  title: "transformation — johnny betancourt",
  description: "public dashboard of my body transformation journey.",
};

export default function TransformationPage() {
  const deficitCurrent = 0;
  const deficitGoal = 70000;
  const deficitPct = Math.round((deficitCurrent / deficitGoal) * 100 * 10) / 10;

  return (
    <div>
      <h1>
        <span className="italic-serif">transformation</span>
      </h1>
      <p className="mt-6 text-lg" style={{ color: "var(--color-muted)" }}>
        public dashboard of my body transformation journey. updated a few times a week.
      </p>

      <section className="mt-16">
        <h2>calorie deficit</h2>
        <div className="mt-6 p-6 rounded-lg" style={{ background: "rgba(255,255,255,0.6)" }}>
          <div className="flex justify-between items-baseline text-sm mb-2" style={{ color: "var(--color-muted)" }}>
            <span>cumulative deficit</span>
            <span>{deficitCurrent.toLocaleString()} / {deficitGoal.toLocaleString()} cal</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden border border-black/10" style={{ background: "rgba(0,0,0,0.05)" }}>
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${deficitPct}%`, background: "var(--color-ink)" }}
            />
          </div>
          <div className="mt-2 text-sm font-medium">{deficitPct}%</div>
        </div>
      </section>

      <section className="mt-16">
        <h2>body composition</h2>
        <div className="mt-6 p-8 rounded-lg border border-black/10 text-center" style={{ color: "var(--color-muted)" }}>
          chart coming soon — first inbody scan needed.
        </div>
      </section>

      <section className="mt-16">
        <h2>progress photos</h2>
        <div className="mt-6 p-8 rounded-lg border border-black/10 text-center" style={{ color: "var(--color-muted)" }}>
          no photos yet.
        </div>
      </section>
    </div>
  );
}