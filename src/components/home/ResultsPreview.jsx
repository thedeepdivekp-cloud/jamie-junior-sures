const results = [
  {
    match: "Arsenal vs Chelsea",
    prediction: "Over 2.5 Goals",
    result: "3 - 1",
    status: "Won",
  },
  {
    match: "Barcelona vs Sevilla",
    prediction: "Home Win",
    result: "2 - 0",
    status: "Won",
  },
  {
    match: "PSG vs Lyon",
    prediction: "BTTS",
    result: "1 - 1",
    status: "Won",
  },
];

function ResultsPreview() {
  return (
    <section
      id="results"
      className="bg-slate-950 py-14 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            Recent Results
          </h2>

          <p className="mt-4 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            A look at some of our latest successful football predictions.
          </p>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {results.map((item) => (
            <div
              key={item.match}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl hover:border-yellow-400/30 transition duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                {/* Match */}
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {item.match}
                  </h3>

                  <p className="text-slate-400 mt-1">
                    Prediction:
                    <span className="text-yellow-400 font-semibold ml-2">
                      {item.prediction}
                    </span>
                  </p>
                </div>

                {/* Score */}
                <div className="text-center">
                  <p className="text-slate-400 text-sm uppercase">
                    Final Score
                  </p>

                  <h4 className="text-2xl font-black text-green-400">
                    {item.result}
                  </h4>
                </div>

                {/* Status */}
                <div className="flex justify-center lg:justify-end">
                  <span className="bg-green-600 text-white px-5 py-2 rounded-full font-bold text-sm">
                    {item.status}
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ResultsPreview;