import { useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#" },
  { name: "Programs", href: "#" },
  { name: "Gallery", href: "#" },
  { name: "Admissions", href: "#" },
  { name: "Contact", href: "#" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <Container>
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-[#0F4C81]">
            DETTROIN
          </h1>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-slate-700 hover:text-[#0F4C81] transition"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <Button>Apply Now</Button>
          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden pb-6">

            <div className="flex flex-col gap-5">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-700 font-medium"
                >
                  {link.name}
                </a>
              ))}

              <Button>
                Apply Now
              </Button>

            </div>

          </div>
        )}

      </Container>
    </header>
  );
}

export default Navbar;