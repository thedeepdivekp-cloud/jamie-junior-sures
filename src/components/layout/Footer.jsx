import logo from "../../assets/images/logo.jpg";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>

            <div className="flex items-center gap-3 mb-4">

              <img
                src={logo}
                alt="Jamie Junior Logo"
                className="w-14 h-14 rounded-full border-2 border-yellow-400 object-cover"
              />

              <div>
                <h2 className="text-xl font-black text-white">
                  Jamie Junior
                </h2>

                <p className="text-yellow-400 text-xs uppercase tracking-[2px]">
                  Sures & Predictions
                </p>
              </div>

            </div>

            <p className="text-slate-400 leading-7">
              Expert football predictions, daily betting tips,
              professional match analysis and premium VIP packages.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-white font-bold text-lg mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <button
                onClick={() =>
                  document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-left text-slate-400 hover:text-yellow-400"
              >
                Home
              </button>

              <button
                onClick={() =>
                  document.getElementById("free-bet")?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-left text-slate-400 hover:text-yellow-400"
              >
                Free Bet
              </button>

              <button
                onClick={() =>
                  document.getElementById("vip")?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-left text-slate-400 hover:text-yellow-400"
              >
                VIP Packages
              </button>

              <button
                onClick={() =>
                  document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-left text-slate-400 hover:text-yellow-400"
              >
                Results
              </button>

              <button
                onClick={() =>
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-left text-slate-400 hover:text-yellow-400"
              >
                About
              </button>

              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-left text-slate-400 hover:text-yellow-400"
              >
                Contact
              </button>

            </div>

          </div>

          {/* Socials */}
          <div>

            <h3 className="text-white font-bold text-lg mb-5">
              Connect With Us
            </h3>

            <div className="flex gap-4">

              <a
                href="https://wa.me/256787178158"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-green-500 hover:text-white transition flex items-center justify-center"
              >
                <FaWhatsapp size={22} />
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-blue-600 hover:text-white transition flex items-center justify-center"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-pink-600 hover:text-white transition flex items-center justify-center"
              >
                <FaInstagram size={22} />
              </a>

            </div>

            <p className="text-slate-400 mt-6">
              Follow us for daily football predictions and VIP updates.
            </p>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2026 Jamie Junior Sures & Predictions. All Rights Reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Built with ❤️ for football fans.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;