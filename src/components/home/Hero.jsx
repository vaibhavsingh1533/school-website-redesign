import Container from "../common/Container";
import heroImage from "../../assets/images/hero-image.jpg";
import logo from "../../assets/images/logo.png";
import { ArrowRight, PlayCircle } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF5FF] pt-36 pb-24"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            {/* Logo */}
            <div className="mb-6 flex items-center gap-4">
              <div className="rounded-2xl bg-white p-3 shadow-lg">
                <img
                  src={logo}
                  alt="Dettroin International School"
                  className="h-16 w-16 object-contain"
                />
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-wide text-[#123458]">
                  DETTROIN
                </h3>

                <p className="text-sm font-medium uppercase tracking-[3px] text-[#D4A017]">
                  International School
                </p>
              </div>
            </div>

            <span className="inline-flex items-center rounded-full bg-[#D4A017]/10 px-4 py-2 text-sm font-semibold text-[#D4A017]">
              Admissions Open • 2026–27
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-[#123458] lg:text-6xl">
              Where Learning
              <br />
              Meets Excellence
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              A modern learning environment where students grow with confidence,
              creativity, and academic excellence. Join a community that
              prepares children for a bright future.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#admission"
                className="inline-flex items-center gap-2 rounded-full bg-[#123458] px-7 py-4 font-semibold text-white transition hover:bg-[#0E2740]"
              >
                <span>Enroll Now</span>
                <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-4 font-semibold text-slate-700 transition hover:border-[#123458]"
              >
                <PlayCircle size={20} />
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-3 gap-6">
              <div>
                <h2 className="text-3xl font-bold text-[#123458]">1500+</h2>
                <p className="mt-2 text-slate-600">Students</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-[#123458]">120+</h2>
                <p className="mt-2 text-slate-600">Teachers</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-[#123458]">25+</h2>
                <p className="mt-2 text-slate-600">Years</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src={heroImage}
              alt="Students studying"
              className="w-full rounded-[32px] object-cover shadow-2xl"
            />

            {/* Glass Logo Badge */}
            <div className="absolute left-6 top-6 rounded-2xl border border-white/30 bg-white/20 p-3 backdrop-blur-md">
              <img
                src={logo}
                alt="School Logo"
                className="h-14 w-14 object-contain"
              />
            </div>

            {/* Success Card */}
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 shadow-xl">
              <p className="text-sm text-slate-500">
                Student Success Rate
              </p>

              <h3 className="mt-1 text-3xl font-bold text-[#123458]">
                98%
              </h3>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;