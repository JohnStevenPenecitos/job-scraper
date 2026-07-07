export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Find Your Dream Job{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Faster
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300 sm:text-xl max-w-2xl mx-auto">
            JobFlow aggregates thousands of job listings from top companies and delivers personalized matches directly to you. Stop scrolling, start applying.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-zinc-950 shadow-sm hover:bg-zinc-100 transition-colors w-full sm:w-auto"
            >
              Start Searching Free
            </a>
            <a
              href="#"
              className="rounded-full border border-zinc-700 px-8 py-3.5 text-base font-semibold text-white hover:bg-zinc-800 transition-colors w-full sm:w-auto"
            >
              Watch Demo
            </a>
          </div>
          <p className="mt-6 text-sm text-zinc-400">
            No credit card required · Free forever for basic search
          </p>
        </div>
      </div>
    </section>
  );
}