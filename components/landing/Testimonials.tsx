const testimonials = [
  {
    quote: "JobFlow helped me land my dream role at a Fortune 500 company in just 3 weeks. The personalized job matches were incredibly accurate.",
    author: "Sarah Chen",
    role: "Software Engineer at Microsoft",
    avatar: "SC",
  },
  {
    quote: "I was skeptical at first, but the real-time alerts meant I was one of the first applicants for my current position. That made all the difference.",
    author: "Marcus Johnson",
    role: "Product Manager at Stripe",
    avatar: "MJ",
  },
  {
    quote: "The verified employers feature gave me peace of mind. I knew every application I submitted was going to a legitimate company.",
    author: "Emily Rodriguez",
    role: "Data Scientist at Airbnb",
    avatar: "ER",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-zinc-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Loved by job seekers everywhere
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Join thousands of professionals who found their perfect role through JobFlow.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-950 p-8"
            >
              <div className="flex-1">
                <svg className="h-8 w-8 text-zinc-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="mt-4 text-zinc-300">{testimonial.quote}</p>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-zinc-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}