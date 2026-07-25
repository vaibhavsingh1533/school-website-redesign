import Container from "../common/Container";
import admissionImage from "../../assets/images/admission.jpg";

function Admission() {
  return (
    <section
      id="admission"
      className="bg-slate-50 py-24"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Side */}
          <div>
            <span className="font-semibold uppercase tracking-[3px] text-[#D4A017]">
              Admissions Open
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#123458]">
              Start Your Child's Journey With Us
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Join a school where academic excellence, creativity, innovation,
              and character development come together to prepare students for
              the future.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-[#D4A017]" />
                <p>Admissions for Session 2026–27 are now open.</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-[#D4A017]" />
                <p>Scholarships available for deserving students.</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-[#D4A017]" />
                <p>Book a campus visit and meet our faculty.</p>
              </div>
            </div>

            <a
              href="#contact"
              className="mt-10 inline-flex rounded-full bg-[#123458] px-8 py-4 font-semibold text-white transition hover:bg-[#0E2740]"
            >
              Apply Now
            </a>
          </div>

          {/* Right Side */}
          <div className="overflow-hidden rounded-[30px] shadow-2xl">
            <img
              src={admissionImage}
              alt="Admissions"
              className="h-[600px] w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Admission;