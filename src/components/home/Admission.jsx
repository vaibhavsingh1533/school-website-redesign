import Container from "../common/Container";
import admissionImage from "../../assets/images/admission.jpg";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
} from "../../utils/animations";

const admissionPoints = [
  "Admissions for Session 2026–27 are now open.",
  "Scholarships available for deserving students.",
  "Book a campus visit and meet our faculty.",
];

function Admission() {
  return (
    <section id="admission" className="bg-slate-50 py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Side */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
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

            <motion.div
              className="mt-8 space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {admissionPoints.map((point) => (
                <motion.div
                  key={point}
                  variants={fadeUp}
                  className="flex items-center gap-3"
                >
                  <div className="h-3 w-3 rounded-full bg-[#D4A017]" />
                  <p className="text-slate-700">{point}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="#contact"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="mt-10 inline-flex rounded-full bg-[#123458] px-8 py-4 font-semibold text-white transition hover:bg-[#0E2740]"
            >
              Apply Now
            </motion.a>
          </motion.div>

          {/* Right Side */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="overflow-hidden rounded-[30px] shadow-2xl"
          >
            <img
              src={admissionImage}
              alt="Admissions"
              className="h-[320px] w-full rounded-[30px] bg-white object-contain sm:h-[400px] lg:h-[550px]"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Admission;