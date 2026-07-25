import { ArrowRight, Trophy, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import stadium from "../../assets/images/stadium.jpg";
import ceo from "../../assets/images/ceo.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20"
      style={{
        backgroundImage: `url(${stadium})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-2 text-yellow-400 text-sm">
              <Trophy size={16} />
              Daily Football Predictions
            </div>

            {/* Heading */}
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-white">
              Jamie Junior
              <span className="block text-yellow-400">
                Sures & Predictions
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-slate-300 text-lg leading-8">
              Daily free football predictions, premium VIP packages,
              expert analysis, and betting insights to help you make
              informed betting decisions.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button className="bg-yellow-400 text-slate-900 px-7 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition">
                Today's Free Bet
                <ArrowRight size={18} />
              </button>

              <a
                href="https://wa.me/256787178158"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-yellow-400 text-yellow-400 px-7 py-4 rounded-xl font-bold text-center hover:bg-yellow-400 hover:text-slate-900 transition"
              >
                Join VIP
              </a>

            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4 mt-10">

              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="text-green-400" size={18} />
                <span>Daily Free Bet</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="text-green-400" size={18} />
                <span>VIP Packages</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="text-green-400" size={18} />
                <span>Expert Analysis</span>
              </div>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-yellow-400 blur-3xl opacity-20 scale-110"></div>

              {/* Image */}
              <img
                src={ceo}
                alt="CEO Jamie Junior"
                className="relative w-72 sm:w-80 md:w-96 lg:w-[430px] rounded-3xl border-4 border-yellow-400 shadow-2xl object-cover"
              />

              {/* Floating Card */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md border border-yellow-400 rounded-2xl px-6 py-4 shadow-xl">

                <p className="text-yellow-400 font-bold text-center">
                  Jamie Junior
                </p>

                <p className="text-slate-300 text-sm text-center">
                  Founder & CEO
                </p>

              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;