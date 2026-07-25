import Container from "../common/Container";
import campusImage from "../../assets/images/campus-life.jpg";
import {
  BookOpen,
  Dumbbell,
  Microscope,
  MonitorSmartphone,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
} from "../../utils/animations";

const facilities = [
  {
    icon: MonitorSmartphone,
    title: "Smart Classrooms",
  },
  {
    icon: Microscope,
    title: "Modern Science Labs",
  },
  {
    icon: BookOpen,
    title: "Digital Library",
  },
  {
    icon: Dumbbell,
    title: "Sports & Fitness",
  },
];

function CampusLife() {
  return (
    <section id="campus" className="bg-slate-50 py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="font-semibold uppercase tracking-[3px] text-[#D4A017]">
              Campus Life
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#123458]">
              A Place Where Students Learn, Explore & Grow
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Our vibrant campus provides an inspiring environment where
              students develop academically, socially, and creatively through
              modern facilities and engaging activities.
            </p>

            <motion.div
              className="mt-10 grid gap-5 sm:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {facilities.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{
                      y: -6,
                      scale: 1.03,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#123458]/10">
                      <Icon size={24} className="text-[#123458]" />
                    </div>

                    <h3 className="font-semibold text-[#123458]">
                      {item.title}
                    </h3>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <img
              src={campusImage}
              alt="Campus Life"
              className="h-[320px] w-full rounded-[30px] object-cover shadow-xl sm:h-[400px] lg:h-[550px]"
            />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="absolute bottom-6 left-6 rounded-2xl bg-white p-6 shadow-xl"
            >
              <h3 className="text-3xl font-bold text-[#123458]">1500+</h3>
              <p className="mt-1 text-slate-600">
                Happy Students Learning Every Day
              </p>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default CampusLife;