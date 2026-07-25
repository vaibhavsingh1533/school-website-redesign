import Container from "../common/Container";
import {
  GraduationCap,
  MonitorSmartphone,
  ShieldCheck,
  Trophy,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Teachers",
    description:
      "Highly qualified educators dedicated to helping every student succeed academically and personally.",
  },
  {
    icon: MonitorSmartphone,
    title: "Smart Classrooms",
    description:
      "Technology-enabled classrooms that make learning interactive, engaging, and future-ready.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Campus",
    description:
      "A secure, disciplined, and student-friendly environment where every child feels protected.",
  },
  {
    icon: Trophy,
    title: "Excellent Results",
    description:
      "Consistent academic achievements supported by sports, arts, and leadership development.",
  },
];

function WhyChooseUs() {
  return (
    <section id="about" className="bg-white py-24">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#D4A017] font-semibold uppercase tracking-[3px]">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#123458]">
            Building Bright Futures Every Day
          </h2>

          <p className="mt-6 text-slate-600 leading-8">
            We combine quality education, experienced faculty, modern
            facilities, and a safe learning environment to help every student
            reach their full potential.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#123458] hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123458]/10 transition group-hover:bg-[#123458]">
                  <Icon
                    size={30}
                    className="text-[#123458] transition group-hover:text-white"
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#123458]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;