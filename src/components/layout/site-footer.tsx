import { Logo } from "@/components/brand/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
        <Logo compact />
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="text-xs text-zinc-500">
            BUPL Cricket Auction · Official tournament auction
          </p>
          <p className="text-xs text-zinc-400">
            Developed by{" "}
            <a
              href="https://adib-1lm.itch.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-300 underline underline-offset-4 decoration-white/20 transition-colors hover:text-amber-400 hover:decoration-amber-400/50"
            >
              Adib
            </a>
            {" & "}
            <a
              href="https://ridwanul.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-300 underline underline-offset-4 decoration-white/20 transition-colors hover:text-amber-400 hover:decoration-amber-400/50"
            >
              Ridwanul
            </a>
          </p>
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-600">
          Read-only public display
        </p>
      </div>
    </footer>
  );
}
