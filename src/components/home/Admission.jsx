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
  "Admissions for Session 2025–26 are now open.",
  "Scholarships available for deserving students.",
  "Book a campus visit and interact with our faculty.",
];

function Admission() {
  return (
    <section id="admission" className="bg-slate-50 pt-36 pb-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.3fr]">
          {/* Left Content */}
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
              Begin Your Child's Bright Future Today
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Give your child the opportunity to learn in an environment that
              nurtures creativity, academic excellence, leadership, and lifelong
              values.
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
                  className="flex items-start gap-3"
                >
                  <div className="mt-2 h-2.5 w-2.5 rounded-full bg-[#D4A017]" />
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
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-10 inline-flex rounded-full bg-[#123458] px-8 py-4 font-semibold text-white transition duration-300 hover:bg-[#0E2740]"
            >
              Apply Now
            </motion.a>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="group rounded-[28px] bg-white p-3 shadow-2xl"
          >
            <img
              src={admissionImage}
              alt="Admissions Open"
              className="w-full rounded-2xl object-contain transition duration-500 group-hover:scale-[1.02]"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Admission;