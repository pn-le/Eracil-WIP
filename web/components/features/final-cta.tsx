import { WaitlistForm } from "@/components/features/waitlist-form";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_100%,oklch(0.82_0.155_84/0.10),transparent_70%)]"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">
          160 years of muscle memory,{" "}
          <span className="text-primary">finally digital.</span>
        </h2>
        <p className="mt-4 max-w-lg text-muted-foreground">
          We&apos;re building the first prototype now. Join the waitlist for
          early access — or reach out if you have an EMR tablet and want to be
          a tester.
        </p>
        <WaitlistForm className="mt-8 max-w-md" />
      </div>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-muted-foreground">
        <p>
          Eracil · Phillips Le · Boston University ·{" "}
          <a
            href="mailto:phillipsle997@gmail.com"
            className="underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary focus-visible:text-primary"
          >
            phillipsle997@gmail.com
          </a>
        </p>
        <p className="mt-2 text-xs text-muted-foreground/60">
          Eracil is not affiliated with Apple, Samsung, Wacom, reMarkable, Onyx,
          or Amazon. All trademarks belong to their owners.
        </p>
      </footer>
    </section>
  );
}
