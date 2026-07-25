import { CalendarDays, Trophy } from "lucide-react";

function FreeBet() {
  return (
    <section
      id="free-bet"
      className="bg-slate-900 py-14 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-yellow-400 font-semibold uppercase tracking-widest text-sm">
            Free Daily Bet
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3">
            Today's Free Prediction
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            Every day we share a free football prediction to help our visitors
            make informed betting decisions.
          </p>
        </div>

        {/* Card */}
        <div className="max-w-3xl mx-auto bg-slate-800/90 backdrop-blur-lg rounded-3xl border border-slate-700 p-5 sm:p-8 shadow-2xl">

          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

            <span className="inline-flex items-center justify-center bg-green-600 px-4 py-2 rounded-full text-sm font-bold text-white w-fit">
              FREE BET
            </span>

            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <CalendarDays size={18} />
              Today
            </div>

          </div>

          {/* Teams */}
          <div className="text-center">
            <h3 className="text-3xl sm:text-4xl font-black text-white">
              Arsenal
            </h3>

            <p className="text-slate-500 my-3 text-lg font-semibold">VS</p>

            <h3 className="text-3xl sm:text-4xl font-black text-white">
              Chelsea
            </h3>
          </div>

          {/* Prediction */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">

            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700">
              <p className="text-slate-400 text-sm uppercase tracking-wide">
                Prediction
              </p>

              <h4 className="text-yellow-400 text-xl sm:text-2xl font-bold mt-2">
                Over 2.5 Goals
              </h4>
            </div>

            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-700">
              <p className="text-slate-400 text-sm uppercase tracking-wide">
                Odds
              </p>

              <h4 className="text-green-400 text-xl sm:text-2xl font-bold mt-2">
                2.05
              </h4>
            </div>

          </div>

          {/* Button */}
          <button className="mt-8 w-full bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold py-4 rounded-2xl transition duration-300 flex items-center justify-center gap-2 hover:scale-[1.02]">
            <Trophy size={20} />
            View More Free Predictions
          </button>

        </div>

      </div>
    </section>
  );
}

export default FreeBet;