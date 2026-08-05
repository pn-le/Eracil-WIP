import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PAIN_POINTS = [
  {
    name: "Apple Pencil",
    pain: "Double-tap to erase misfires mid-stroke — so many users just turn it off. Pencil Pro added squeeze, roll, and haptics… still no eraser.",
  },
  {
    name: "Samsung S Pen / Lenovo",
    pain: "Hold a barrel button while drawing. Accidental presses erase your notes; the forums are full of “how do I remap this” threads.",
  },
  {
    name: "Everyone else",
    pain: "Tap the toolbar, switch tools, erase, switch back. Every single erase breaks your flow.",
  },
];

export function Problem() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Erasing is broken on every stylus
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
        The most frequent action after writing is buried behind gestures,
        buttons, and menus. A wooden pencil solved this in 1858 — flip it.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {PAIN_POINTS.map((p) => (
          <Card
            key={p.name}
            className="border-white/10 bg-white/[0.04] backdrop-blur transition-colors hover:border-white/20"
          >
            <CardHeader>
              <CardTitle className="text-base">{p.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {p.pain}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
