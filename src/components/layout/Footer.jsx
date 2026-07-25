import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

import logo from "../../assets/images/logo.png";
import Container from "../common/Container";

function Footer() {
  return (
    <footer className="bg-[#123458] text-white">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <img
              src={logo}
              alt="Dettroin School"
              className="h-20 rounded-xl bg-white p-2"
            />

            <p className="mt-6 leading-7 text-slate-300">
              Empowering young minds through quality education, innovation,
              creativity, and holistic development.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#D4A017]"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#D4A017]"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#D4A017]"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">Quick Links</h3>

            <ul className="space-y-4 text-slate-300">
              <li>
                <a href="#home" className="transition hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="transition hover:text-white">
                  About
                </a>
              </li>

              <li>
                <a href="#programs" className="transition hover:text-white">
                  Programs
                </a>
              </li>

              <li>
                <a href="#gallery" className="transition hover:text-white">
                  Gallery
                </a>
              </li>

              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">Contact</h3>

            <div className="space-y-5 text-slate-300">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@dettroin.edu.in</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <span>
                  123 School Road,
                  <br />
                  Bhopal, Madhya Pradesh
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">Stay Updated</h3>

            <p className="mb-5 text-slate-300">
              Subscribe to receive updates about admissions, events, and school
              activities.
            </p>

            <input
              type="email"
              placeholder="Your email"
              className="mb-4 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-slate-300 outline-none"
            />

            <button className="w-full rounded-xl bg-[#D4A017] py-3 font-semibold text-[#123458] transition hover:bg-yellow-400">
              Subscribe
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-sm text-slate-400">
          © 2026 Dettroin International School. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;