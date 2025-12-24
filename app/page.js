"use client";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-white font-mono dark:bg-black">
      <style jsx>{`
        @keyframes blink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }
        .cursor-blink {
          animation: blink 1s infinite;
        }
      `}</style>
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-size-[48px_48px]" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />

      <main className="relative z-10 flex flex-col items-center px-6">
        {/* Logo mark */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-5xl font-light text-neutral-900 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
          ?
        </div>

        {/* Brand name */}
        <h1 className="mb-3 text-6xl font-semibold tracking-tight text-neutral-900 dark:text-white md:text-7xl">
          colabrix
        </h1>

        {/* Tagline */}
        <p className="mb-12 max-w-md text-center text-base text-neutral-600 dark:text-neutral-400">
          where_work_happens(); // where_teams_win();
        </p>

        {/* Status */}
        <p className="flex items-center gap-1 text-sm font-medium text-neutral-500 dark:text-neutral-500">
          $ launching_soon ...
          <span className="cursor-blink inline-block h-4 w-2 bg-green-500" />
        </p>
      </main>
    </div>
  );
}
