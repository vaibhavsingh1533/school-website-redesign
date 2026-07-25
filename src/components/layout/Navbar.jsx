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
        scrolled ? "bg-white shadow-lg py-3" : "bg-transparent py-5"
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-slate-700 transition hover:text-[#D4A017]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Button */}
          <a
            href="#admission"
            className="hidden lg:flex items-center justify-center rounded-full bg-[#123458] px-6 py-3 font-semibold text-white hover:bg-[#0f2d47] transition"
          >
            Enroll Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-[#123458]"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden mt-5 rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-medium text-slate-700 hover:text-[#D4A017]"
                >
                  {link.name}
                </a>
              ))}

              {/* Mobile Button */}
              <a
                href="#admission"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-[#123458] px-6 py-3 text-center font-semibold text-white hover:bg-[#0f2d47] transition"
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