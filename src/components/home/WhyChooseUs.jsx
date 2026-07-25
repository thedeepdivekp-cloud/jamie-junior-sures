import {
  BarChart3,
  Gift,
  ShieldCheck,
  MessageCircle,
  Trophy,
  Clock3,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Data-Driven Analysis",
    description:
      "Predictions are based on statistics, team form, and match analysis.",
  },
  {
    icon: Gift,
    title: "Free Bet Every Day",
    description:
      "Enjoy a carefully selected free football prediction every single day.",
  },
  {
    icon: Trophy,
    title: "4 VIP Packages",
    description:
      "Choose the package that best suits your betting style and budget.",
  },
  {
    icon: MessageCircle,
    title: "Fast VIP Updates",
    description:
      "Receive your predictions quickly through our VIP communication channels.",
  },
  {
    icon: Clock3,
    title: "Daily Coverage",
    description:
      "Fresh football predictions and betting insights posted every day.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Approach",
    description:
      "We focus on informed analysis instead of unrealistic guarantees.",
  },
];

function WhyChooseUs() {
  return (
    <section
      id="about"
      className="bg-slate-900 py-14 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12 md:mb-16">

          <p className="text-yellow-400 uppercase tracking-[3px] text-sm font-semibold">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Helping You Bet Smarter
          </h2>

          <p className="mt-5 text-slate-400 text-base sm:text-lg max-w-3xl mx-auto">
            We provide football predictions backed by research, statistics, and
            consistency, helping our members make informed betting decisions.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group bg-slate-800 border border-slate-700 rounded-3xl p-6 shadow-xl hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-yellow-400/10 flex items-center justify-center mb-6 group-hover:bg-yellow-400/20 transition">
                  <Icon className="text-yellow-400" size={30} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-400 leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;