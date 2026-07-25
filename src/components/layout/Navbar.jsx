import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../common/Container";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Gallery", href: "#gallery" },
  { name: "Admission", href: "#admission" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold tracking-wide text-[#123458]"
          >
            DETTROIN
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-700 hover:text-[#D4A017] transition font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Enroll Button */}
          <a
            href="#admission"
            className="hidden lg:inline-flex items-center rounded-full bg-[#123458] px-6 py-3 text-white font-semibold hover:bg-[#0f2d47] transition"
          >
            Enroll Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-slate-800"
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden mt-5 rounded-2xl bg-white shadow-xl p-6">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-slate-700 font-medium"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#admission"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#123458] text-white text-center py-3 font-semibold"
              >
                Enroll Now
              </a>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Navbar;