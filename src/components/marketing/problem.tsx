const problems = [
  { question: "“Did I pay for March?”", cause: "Missing or unclear payment records", tilt: "-rotate-2" },
  { question: "“That was never agreed.”", cause: "Unclear tenancy terms", tilt: "rotate-1 lg:translate-y-6" },
  { question: "“The crack was already there.”", cause: "Poorly documented property condition", tilt: "-rotate-1" },
  { question: "“I reported that weeks ago.”", cause: "Maintenance that is hard to track", tilt: "rotate-2 lg:translate-y-4" },
  { question: "“Show me the proof.”", cause: "Disagreements built on incomplete records", tilt: "-rotate-1" },
];

export function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="max-w-2xl font-display text-3xl font-bold text-balance sm:text-4xl">
        Most rental arguments start with something nobody wrote down.
      </h2>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {problems.map(({ question, cause, tilt }) => (
          <li key={cause} className={`slab flex flex-col justify-between gap-6 rounded-2xl p-5 transition duration-300 hover:-translate-y-2 hover:rotate-0 ${tilt}`}>
            <p className="font-display text-xl font-semibold">{question}</p>
            <p className="text-sm text-muted">{cause}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
