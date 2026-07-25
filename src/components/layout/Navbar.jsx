import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../common/Container";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Programs", href: "#programs", id: "programs" },
  { name: "Gallery", href: "#gallery", id: "gallery" },
  { name: "Admission", href: "#admission", id: "admission" },
  { name: "Contact", href: "#contact", id: "contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((link) =>
        document.getElementById(link.id)
      );

      let currentSection = "home";

      sections.forEach((section) => {
        if (section) {
          const sectionTop = section.offsetTop - 120;
          const sectionHeight = section.offsetHeight;

          if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
          ) {
            currentSection = section.id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white py-3 shadow-lg" : "bg-transparent py-5"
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
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative font-medium transition duration-300 ${
                  activeSection === link.id
                    ? "text-[#D4A017]"
                    : "text-slate-700 hover:text-[#D4A017]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-[#D4A017] transition-all duration-300 ${
                    activeSection === link.id ? "w-full" : "w-0"
                  }`}
                ></span>
              </a>
            ))}
          </nav>

          {/* Desktop Button */}
          <a
            href="#admission"
            className="hidden items-center justify-center rounded-full bg-[#123458] px-6 py-3 font-semibold text-white transition hover:bg-[#0f2d47] lg:flex"
          >
            Enroll Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#123458] lg:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mt-5 rounded-2xl bg-white p-6 shadow-xl lg:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-medium transition ${
                    activeSection === link.id
                      ? "text-[#D4A017]"
                      : "text-slate-700 hover:text-[#D4A017]"
                  }`}
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#admission"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-[#123458] px-6 py-3 text-center font-semibold text-white transition hover:bg-[#0f2d47]"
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