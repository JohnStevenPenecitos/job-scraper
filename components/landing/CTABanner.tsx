export default function CTABanner() {
  return (
    <section className="bg-zinc-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-16 sm:px-16 sm:py-24 lg:flex lg:items-center lg:justify-between lg:px-24">
          <div className="lg:max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to accelerate your job search?
            </h2>
            <p className="mt-4 text-lg text-blue-100">
              Join over 50,000 job seekers who have already transformed their career search with JobFlow. Your next opportunity is waiting.
            </p>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 lg:mt-0 lg:flex-shrink-0">
            <a
              href="#"
              className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-zinc-950 shadow-sm hover:bg-zinc-100 transition-colors text-center"
            >
              Get Started Free
            </a>
            <a
              href="#"
              className="rounded-full border-2 border-white px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors text-center"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}