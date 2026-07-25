function CTA() {
  return (
    <section
      id="contact"
      className="bg-yellow-400 py-14 md:py-20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center">

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
          Ready to Join Our VIP Community?
        </h2>

        <p className="mt-5 text-base sm:text-lg text-slate-800 max-w-2xl mx-auto">
          Get premium football predictions, expert analysis, and VIP tips
          delivered every day directly to your WhatsApp.
        </p>

        <a
          href="https://wa.me/256787178158"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center mt-8 w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-slate-800 hover:scale-105 transition duration-300"
        >
          Join VIP Now
        </a>

      </div>
    </section>
  );
}

export default CTA;