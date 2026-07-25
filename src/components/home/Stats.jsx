const stats = [
  { value: "1", label: "Free Bet Daily" },
  { value: "4", label: "VIP Packages" },
  { value: "24/7", label: "Updates" },
  { value: "100%", label: "Football Focus" },
];

function Stats() {
  return (
    <section className="relative -mt-10 md:-mt-16 z-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-2 lg:grid-cols-4 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">

          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`
                p-6 md:p-8
                text-center
                transition-all
                duration-300
                hover:bg-slate-800
                hover:scale-[1.02]
                ${
                  index !== stats.length - 1
                    ? "border-b lg:border-b-0 lg:border-r border-slate-800"
                    : ""
                }
              `}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-yellow-400">
                {stat.value}
              </h2>

              <p className="mt-2 text-sm sm:text-base text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;