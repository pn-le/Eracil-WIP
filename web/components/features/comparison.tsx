import { Check, Minus } from "lucide-react";

const COLUMNS = [
  "Flip eraser",
  "Pressure both ends",
  "Pencil form + feel",
  "Battery-free",
  "Price",
] as const;

const ROWS: { name: string; marks: boolean[]; price: string; hero?: boolean }[] = [
  { name: "Apple Pencil Pro", marks: [false, false, false, false], price: "$129" },
  { name: "Samsung S Pen Creator", marks: [false, false, false, true], price: "$99" },
  { name: "Wacom Pro Pen 3E", marks: [true, true, false, true], price: "~$100" },
  { name: "Commodity EMR clones", marks: [true, true, false, true], price: "$25" },
  { name: "FiftyThree Pencil (†2016)", marks: [true, false, true, false], price: "$60" },
  { name: "Eracil", marks: [true, true, true, true], price: "$59–79", hero: true },
];

function Mark({ on, hero }: { on: boolean; hero?: boolean }) {
  return on ? (
    <Check
      className={`mx-auto size-4 ${hero ? "text-primary" : "text-foreground/70"}`}
      aria-label="Yes"
    />
  ) : (
    <Minus className="mx-auto size-4 text-muted-foreground/40" aria-label="No" />
  );
}

export function Comparison() {
  return (
    <section className="border-y border-white/5 bg-white/[0.02]">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Nobody owns “feels like a pencil”
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
          Flip erasers exist — but only bolted onto plastic pro pens or $25
          clones.
        </p>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Stylus</th>
                {COLUMNS.map((c) => (
                  <th key={c} className="pb-3 text-center font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr
                  key={r.name}
                  className={
                    r.hero
                      ? "bg-primary/[0.08] font-medium"
                      : "hover:bg-white/[0.03]"
                  }
                >
                  <td
                    className={`rounded-l-lg border-y border-l py-3 pl-3 pr-4 ${
                      r.hero ? "border-primary/30 text-primary" : "border-transparent"
                    }`}
                  >
                    {r.name}
                  </td>
                  {r.marks.map((m, i) => (
                    <td
                      key={i}
                      className={`border-y py-3 text-center ${
                        r.hero ? "border-primary/30" : "border-transparent"
                      }`}
                    >
                      <Mark on={m} hero={r.hero} />
                    </td>
                  ))}
                  <td
                    className={`rounded-r-lg border-y border-r py-3 text-center ${
                      r.hero ? "border-primary/30 text-primary" : "border-transparent"
                    }`}
                  >
                    {r.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          FiftyThree built exactly this for iPad in 2013 — and died on Apple’s
          closed protocol. Eracil targets the open EMR ecosystem instead.
        </p>
      </div>
    </section>
  );
}
