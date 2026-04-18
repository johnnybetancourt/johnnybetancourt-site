export const metadata = {
  title: "meet — johnny betancourt",
  description: "free 2-hour deep dive sessions to work on your hardest problem.",
};

const TOPICS = [
  "interpersonal conflict",
  "difficult conversations",
  "negotiation strategy",
  "people challenges at work",
  "career decisions",
  "communication challenges",
  "decision frameworks",
  "founder stuff",
  "finding win-wins",
];

export default function MeetPage() {
  return (
    <div>
      <h1>
        two hours to work on <span className="italic-serif">your hardest problem</span>
      </h1>
      <p className="mt-4 text-lg" style={{ color: "var(--color-muted)" }}>
        free deep dive with johnny betancourt
      </p>

      <section className="mt-16">
        <h2>the offer</h2>
        <p className="mt-4">
          i&apos;m offering a free 2-hour session to help you work through a real problem you&apos;re stuck on.
        </p>
      </section>

      <section className="mt-16">
        <h2>why i&apos;m doing this</h2>
        <p className="mt-4">
          i sold clutchprep to pearson in 2022. a year after my earnout ended, i have time and resources, and i want to put them to use.
        </p>
        <p className="mt-4">
          rather than rushing into the next thing, i want to spend this chapter helping people solve hard problems. i trust that being useful and leaning into my strengths will lead to somewhere interesting.
        </p>
        <p className="mt-4">
          my bet: if i actually help you solve something challenging, good things will follow for both of us.
        </p>
        <p className="mt-4">maybe it&apos;s a deepened friendship</p>
        <p className="mt-1">maybe it&apos;s future work together</p>
        <p className="mt-1">maybe it&apos;s an introduction</p>
        <p className="mt-1">maybe it&apos;s just the satisfaction of a problem solved.</p>
      </section>

      <section className="mt-16">
        <h2>what i&apos;m good at</h2>
        <p className="mt-4">
          i&apos;ve been told i&apos;m good at deep listening, asking the question you didn&apos;t know you needed, and helping you see your situation with fresh eyes.
        </p>
        <p className="mt-4">
          this works best if you have something specific: a negotiation you&apos;re preparing for, a conflict you can&apos;t resolve, a decision you keep avoiding, etc.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <span
              key={topic}
              className="px-4 py-2 text-sm rounded-full"
              style={{ background: "rgba(0,0,0,0.05)", color: "var(--color-accent)" }}
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-16 p-8 rounded-lg" style={{ background: "rgba(255,255,255,0.6)" }}>
        <h2>book a free deep dive</h2>
        <p className="mt-4">
          pick a 2-hour slot that works for you. i&apos;ll ask a few questions when you book so i can come prepared.
        </p>
                <a
          href="https://cal.com/johnny-betancourt-51y8xu/2-hour-deep-dive-meeting-free"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 px-6 py-3 rounded-lg text-white"
          style={{ background: "var(--color-ink)" }}
        >
          see available times
        </a>
        <p className="mt-4 text-sm" style={{ color: "var(--color-muted)" }}>
          currently offering limited slots each week
        </p>
      </section>
    </div>
  );
}