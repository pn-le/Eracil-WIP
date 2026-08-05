import { Eraser, Hexagon, Unplug, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Eraser,
    title: "Pressure-sensitive flip eraser",
    body: "Soft and hard erasing, recognized instantly by the host. Doubles as a blender in art apps.",
  },
  {
    icon: Unplug,
    title: "No battery, ever",
    body: "Passive EMR — powered by the screen itself. A real pencil has no charger.",
  },
  {
    icon: Hexagon,
    title: "Hex anti-roll body",
    body: "#2 pencil weight, balance, and matte finish. Never rolls off the desk.",
  },
  {
    icon: Zap,
    title: "Zero setup",
    body: "No pairing, no app, no firmware updates. Pick it up and write.",
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Flip it. <span className="text-primary">Like a pencil.</span>
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
        160 years of muscle memory, finally digital.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <Card
            key={f.title}
            className="group border-white/10 bg-white/[0.04] backdrop-blur transition-colors hover:border-primary/30"
          >
            <CardHeader className="flex flex-row items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <f.icon className="size-4" aria-hidden />
              </span>
              <CardTitle className="text-base">{f.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {f.body}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
