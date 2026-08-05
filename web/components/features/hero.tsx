import { PencilIllustration } from "@/components/features/pencil-illustration";
import { WaitlistForm } from "@/components/features/waitlist-form";

const HOSTS = ["Galaxy Tab", "reMarkable", "Onyx Boox", "Kindle Scribe"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* backdrop glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.82_0.155_84/0.13),transparent_70%)]"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-20 pt-24 text-center sm:pt-32">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-wide text-primary">
          Battery-free · Wacom EMR · No pairing
        </span>
        <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-6xl">
          The stylus that erases{" "}
          <span className="text-primary">like a pencil.</span>
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
          Write with the tip. Flip to erase. No buttons, no gestures, no
          charging — a digital stylus that is, as far as your hand can tell, a
          #2 pencil.
        </p>
        <PencilIllustration className="mt-10 w-full max-w-xl drop-shadow-[0_8px_24px_rgba(245,184,0,0.15)] transition-transform duration-500 hover:rotate-180" />
        <p className="mt-2 text-xs text-muted-foreground/70">
          (Go ahead — flip it.)
        </p>
        <WaitlistForm className="mt-10 max-w-md" />
        <p className="mt-6 text-sm text-muted-foreground">
          Works out of the box with{" "}
          {HOSTS.map((h, i) => (
            <span key={h}>
              <span className="font-medium text-foreground">{h}</span>
              {i < HOSTS.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
