import Container from "../common/Container";
import {
  Baby,
  BookOpen,
  GraduationCap,
  Microscope,
} from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../../utils/animations";

const programs = [
  {
    icon: Baby,
    title: "Pre-Primary",
    description:
      "A joyful learning environment that builds creativity, confidence, and communication skills through interactive activities.",
  },
  {
    icon: BookOpen,
    title: "Primary Education",
    description:
      "A strong academic foundation focused on developing curiosity, problem-solving, and essential life skills.",
  },
  {
    icon: GraduationCap,
    title: "Secondary Education",
    description:
      "Comprehensive academic preparation combined with leadership, innovation, and critical thinking.",
  },
  {
    icon: Microscope,
    title: "STEM & Innovation",
    description:
      "Hands-on learning through science labs, technology, robotics, and practical experiments.",
  },
];

function Programs() {
  return (
    <section id="programs" className="bg-white py-24">
      <Container>
        {/* Heading */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="font-semibold uppercase tracking-[3px] text-[#D4A017]">
            Academic Programs
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#123458]">
            Learning Designed for Every Stage
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Our curriculum encourages academic excellence, creativity, and
            practical learning, ensuring every student grows with confidence.
          </p>
        </motion.div>

        {/* Program Cards */}
        <motion.div
          className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <motion.div
                key={program.title}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-8 transition-all duration-300 hover:border-[#123458] hover:bg-white hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123458]/10 transition group-hover:bg-[#123458]">
                  <Icon
                    size={30}
                    className="text-[#123458] transition group-hover:text-white"
                  />
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-[#123458]">
                  {program.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {program.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}

export default Programs;