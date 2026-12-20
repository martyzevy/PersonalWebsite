import Link from "next/link";

export default function NotFound() {
  return (
    <div className="gutter relative z-10 flex min-h-[70svh] items-center">
      <div className="mx-auto w-full max-w-6xl">
        <p className="label mb-6 tabular">404</p>
        <h1 className="text-title max-w-[16ch] font-medium tracking-tight text-ink">
          That page doesn&apos;t exist.
        </h1>
        <div className="mt-10 flex gap-3">
          <Link
            href="/"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-void transition-opacity hover:opacity-90"
          >
            Home
          </Link>
          <Link
            href="/work"
            className="rounded-full border border-line px-5 py-2.5 text-sm text-ink-dim transition-colors hover:border-line-strong hover:text-ink"
          >
            See the work
          </Link>
        </div>
      </div>
    </div>
  );
}
