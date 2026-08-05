const TIMELINE = [
  {
    year: "2014",
    who: "Microsoft",
    event: "Surface Pen 2 drops the tail eraser.",
    reversal: false,
  },
  {
    year: "2015",
    who: "Microsoft",
    event:
      "Surface Pro 4 pen restores it. Standard on every Surface pen since.",
    reversal: true,
  },
  {
    year: "2022",
    who: "Wacom",
    event: "Pro Pen 3 ships without the eraser. Reviews call it a step backward.",
    reversal: false,
  },
  {
    year: "2024",
    who: "Wacom",
    event: "Pro Pen 3E released specifically to add the physical eraser back.",
    reversal: true,
  },
];

export function Proof() {
  return (
    <section className="border-y border-white/5 bg-white/[0.02]">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
          The market already told us — twice
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
          Two giants removed the flip eraser, faced backlash, and brought it
          back.
        </p>
        <ol className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-4">
          {TIMELINE.map((t) => (
            <li
              key={t.year}
              className={`rounded-xl border p-5 backdrop-blur ${
                t.reversal
                  ? "border-primary/30 bg-primary/[0.07]"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div
                className={`font-mono text-sm font-bold ${
                  t.reversal ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {t.year}
              </div>
              <div className="mt-1 text-sm font-semibold">{t.who}</div>
              <p className="mt-2 text-sm text-muted-foreground">{t.event}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 max-w-2xl text-center text-lg font-medium text-foreground/90">
          “Nobody removes-then-restores a feature twice in an industry unless
          users demand it.”
        </p>
      </div>
    </section>
  );
}
