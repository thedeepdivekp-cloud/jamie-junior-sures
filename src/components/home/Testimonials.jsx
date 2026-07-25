const testimonials = [
  {
    name: "Michael",
    text: "The daily free bets are very helpful. I also love the VIP packages.",
  },
  {
    name: "Sarah",
    text: "Professional analysis and timely updates. Highly recommended.",
  },
  {
    name: "Brian",
    text: "I've learned to make better betting decisions from their analysis.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-slate-900 py-14 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            What Our Members Say
          </h2>

          <p className="mt-4 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Trusted by football fans who rely on our daily predictions and VIP tips.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-slate-800 border border-slate-700 rounded-3xl p-6 shadow-xl hover:border-yellow-400/40 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Stars */}
              <div className="text-yellow-400 text-xl mb-4">
                ★★★★★
              </div>

              {/* Quote */}
              <p className="text-slate-300 leading-7 text-base">
                "{item.text}"
              </p>

              {/* Divider */}
              <div className="w-12 h-1 bg-yellow-400 rounded-full mt-6 mb-4"></div>

              {/* Name */}
              <h4 className="font-bold text-lg text-white">
                {item.name}
              </h4>

              <p className="text-sm text-slate-500 mt-1">
                Verified Member
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;