import { MessageCircle, Clock3, ShieldCheck } from "lucide-react";

function WhatsAppSupport() {
  return (
    <section
      id="whatsapp"
      className="bg-slate-950 py-14 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12">

          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* Left */}
            <div>

              <span className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
                <MessageCircle size={18} />
                WhatsApp Support
              </span>

              <h2 className="mt-6 text-3xl md:text-5xl font-black text-white">
                Need Help?
              </h2>

              <p className="mt-5 text-slate-400 leading-8">
                Have questions about our VIP packages, payments, or daily
                football predictions? Chat with us directly on WhatsApp and
                we'll be happy to assist you.
              </p>

              <a
                href="https://wa.me/256787178158"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold transition"
              >
                Chat on WhatsApp
              </a>

            </div>

            {/* Right */}
            <div className="grid gap-5">

              <div className="bg-slate-800 rounded-2xl p-5 flex gap-4">
                <Clock3 className="text-yellow-400" size={28} />
                <div>
                  <h3 className="text-white font-bold">
                    Fast Replies
                  </h3>
                  <p className="text-slate-400">
                    We respond as quickly as possible during our support hours.
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 rounded-2xl p-5 flex gap-4">
                <ShieldCheck className="text-green-400" size={28} />
                <div>
                  <h3 className="text-white font-bold">
                    VIP Assistance
                  </h3>
                  <p className="text-slate-400">
                    Get help joining VIP packages and accessing your predictions.
                  </p>
                </div>
              </div>

              <div className="bg-slate-800 rounded-2xl p-5 flex gap-4">
                <MessageCircle className="text-blue-400" size={28} />
                <div>
                  <h3 className="text-white font-bold">
                    Easy Communication
                  </h3>
                  <p className="text-slate-400">
                    Reach us directly on WhatsApp for any inquiries or support.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhatsAppSupport;