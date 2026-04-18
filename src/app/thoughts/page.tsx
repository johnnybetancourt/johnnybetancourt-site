export const metadata = {
  title: "thoughts — johnny betancourt",
  description: "writing on whatever i'm thinking about.",
};

export default function ThoughtsPage() {
  return (
    <div>
      <h1>
        <span className="italic-serif">thoughts</span>
      </h1>
      <p className="mt-6 text-lg" style={{ color: "var(--color-muted)" }}>
        first piece coming soon. i&apos;ve had ideas for a while; writing them down is the next step.
      </p>

      <div className="mt-16 p-8 rounded-lg border border-black/10">
        <p style={{ color: "var(--color-muted)" }}>
          nothing published yet. check back soon.
        </p>
      </div>
    </div>
  );
}