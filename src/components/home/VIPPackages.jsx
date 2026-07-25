import { Crown, Star, Target, Layers, CheckCircle2 } from "lucide-react";

const packages = [
  {
    icon: Crown,
    name: "Katafa Group",
    price: "UGX 50,000",
    period: "/month",
    color: "text-yellow-400",
    features: [
      "Premium daily predictions",
      "High-confidence selections",
      "Expert match analysis",
      "VIP support",
    ],
  },
  {
    icon: Star,
    name: "Big Steakers Group",
    price: "UGX 50,000",
    period: "/month",
    color: "text-blue-400",
    features: [
      "Daily premium tips",
      "Weekend accumulators",
      "Big odds selections",
      "Priority updates",
    ],
  },
  {
    icon: Target,
    name: "Odds 2–3 Group",
    price: "UGX 40,000",
    period: "/month",
    color: "text-green-400",
    features: [
      "Daily odds between 2–3",
      "Lower-risk selections",
      "Consistent betting tips",
      "Expert analysis",
    ],
  },
  {
    icon: Layers,
    name: "Super Combinations",
    price: "UGX 25,000",
    period: "/month",
    color: "text-red-400",
    features: [
      "Combination tickets",
      "Weekend specials",
      "Daily updates",
      "Affordable VIP access",
    ],
  },
];

function VIPPackages() {
  return (
    <section
      id="vip"
      className="bg-slate-950 py-10 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-8 md:mb-16">

          <p className="text-yellow-400 uppercase tracking-[2px] text-xs md:text-sm font-semibold">
            VIP Membership
          </p>

          <h2 className="mt-2 text-2xl sm:text-3xl md:text-5xl font-black text-white">
            Choose Your Package
          </h2>

          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Select the package that best suits your betting style.
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">

          {packages.map((pkg) => {
            const Icon = pkg.icon;

            return (
              <div
                key={pkg.name}
                className="group bg-slate-900 border border-slate-800 rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-lg hover:border-yellow-400 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-slate-800 flex items-center justify-center mb-4 md:mb-6">
                  <Icon className={pkg.color} size={24} />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-2xl font-bold text-white">
                  {pkg.name}
                </h3>

                {/* Price */}
                <div className="mt-3 flex items-end gap-1 flex-wrap">
                  <span className="text-2xl md:text-4xl font-black text-yellow-400">
                    {pkg.price}
                  </span>

                  <span className="text-xs md:text-sm text-slate-400">
                    {pkg.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="mt-4 md:mt-6 space-y-2 md:space-y-4">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm md:text-base text-slate-300"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-green-400 mt-0.5 flex-shrink-0"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <a
                  href="https://wa.me/256787178158"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 md:mt-8 block w-full text-center bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold py-2.5 md:py-3.5 rounded-xl md:rounded-2xl text-sm md:text-base transition"
                >
                  Join Now
                </a>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default VIPPackages;