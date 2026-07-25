import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../../assets/images/logo.jpg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    setIsOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3">

        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Jamie Junior Logo"
            className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-full border-2 border-yellow-400"
          />

          <div className="text-left">
            <h1 className="text-white font-black text-base md:text-lg leading-none">
              Jamie Junior
            </h1>

            <p className="text-yellow-400 text-[10px] md:text-xs tracking-[2px] uppercase">
              Sures & Predictions
            </p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold">

          <button
            onClick={() => scrollToSection("home")}
            className="text-slate-300 hover:text-yellow-400 transition"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("free-bet")}
            className="text-slate-300 hover:text-yellow-400 transition"
          >
            Free Bet
          </button>

          <button
            onClick={() => scrollToSection("vip")}
            className="text-slate-300 hover:text-yellow-400 transition"
          >
            VIP Packages
          </button>

          <button
            onClick={() => scrollToSection("results")}
            className="text-slate-300 hover:text-yellow-400 transition"
          >
            Results
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="text-slate-300 hover:text-yellow-400 transition"
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="text-slate-300 hover:text-yellow-400 transition"
          >
            Contact
          </button>

        </div>

        {/* Desktop Join Button */}
        <a
          href="https://wa.me/256787178158"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:block bg-yellow-400 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
        >
          Join VIP
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800">

          <button
            onClick={() => scrollToSection("home")}
            className="block w-full text-left px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("free-bet")}
            className="block w-full text-left px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
          >
            Free Bet
          </button>

          <button
            onClick={() => scrollToSection("vip")}
            className="block w-full text-left px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
          >
            VIP Packages
          </button>

          <button
            onClick={() => scrollToSection("results")}
            className="block w-full text-left px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
          >
            Results
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="block w-full text-left px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="block w-full text-left px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
          >
            Contact
          </button>

          <div className="p-6">
            <a
              href="https://wa.me/256787178158"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-yellow-400 text-slate-900 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              Join VIP
            </a>
          </div>

        </div>
      )}
    </header>
  );
}

export default Navbar;