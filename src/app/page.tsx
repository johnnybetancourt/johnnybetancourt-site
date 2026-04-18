import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>
        hi, i&apos;m <span className="italic-serif">johnny</span>
      </h1>
      <p className="mt-6 text-lg" style={{ color: "var(--color-muted)" }}>
        founder, recovering operator, currently figuring out what&apos;s next.
        this is where i keep what i&apos;m working on.
      </p>

      <div className="mt-16 space-y-8">
        <Link href="/meet" className="block group">
          <h2 className="group-hover:opacity-60 transition-opacity">
            <span className="italic-serif">meet</span> — free deep dive
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
            2-hour sessions to work on your hardest problem.
          </p>
        </Link>

        <Link href="/thoughts" className="block group">
          <h2 className="group-hover:opacity-60 transition-opacity">
            <span className="italic-serif">thoughts</span>
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
            things i&apos;m thinking about. writing as i go.
          </p>
        </Link>

        <Link href="/transformation" className="block group">
          <h2 className="group-hover:opacity-60 transition-opacity">
            <span className="italic-serif">transformation</span>
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
            public dashboard of my body transformation journey.
          </p>
        </Link>

        <Link href="/projects" className="block group">
          <h2 className="group-hover:opacity-60 transition-opacity">
            <span className="italic-serif">projects</span>
          </h2>
          <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
            dream surfacer and other things in motion.
          </p>
        </Link>
      </div>
    </div>
  );
}