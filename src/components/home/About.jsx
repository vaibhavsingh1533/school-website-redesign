import Container from "../common/Container";
import aboutImage from "../../assets/images/about-image.jpg";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, fadeUp, staggerContainer } from "../../utils/animations";

const points = [
  "Experienced and dedicated faculty",
  "Technology-enabled classrooms",
  "Safe and student-friendly campus",
  "Sports, arts, and extracurricular activities",
];

function About() {
  return (
    <section id="about" className="bg-slate-50 py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Image */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <img
              src={aboutImage}
              alt="About School"
              className="h-[320px] w-full rounded-[30px] object-cover shadow-xl sm:h-[400px] lg:h-[550px]"
            />

            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-[#123458] p-6 text-white shadow-xl">
              <h3 className="text-4xl font-bold">25+</h3>
              <p className="mt-2 text-sm">Years of Academic Excellence</p>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="font-semibold uppercase tracking-[3px] text-[#D4A017]">
              About Our School
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#123458]">
              Empowering Young Minds for a Better Tomorrow
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              We believe education is more than academics. Our mission is to
              inspire curiosity, build confidence, and prepare students to
              become responsible global citizens through quality education and
              holistic development.
            </p>

            <motion.div
              className="mt-8 space-y-5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {points.map((point) => (
                <motion.div
                  key={point}
                  variants={fadeUp}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className="mt-1 text-[#123458]"
                    size={22}
                  />
                  <p className="text-slate-700">{point}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="#programs"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10 inline-flex rounded-full bg-[#123458] px-7 py-3 font-semibold text-white transition hover:bg-[#0f2d47]"
            >
              Explore Programs
            </motion.a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default About;