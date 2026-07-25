import Container from "../common/Container";
import contactImage from "../../assets/images/contact.jpg";
import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
} from "../../utils/animations";

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@dettroin.edu.in",
  },
  {
    icon: MapPin,
    title: "Address",
    value: (
      <>
        123 School Road,
        <br />
        Bhopal, Madhya Pradesh
      </>
    ),
  },
];

function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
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
            Contact Us
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#123458]">
            We'd Love to Hear From You
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Have questions about admissions or our programs? Reach out to us
            and our team will be happy to assist you.
          </p>
        </motion.div>

        <div className="mt-16 grid items-start gap-16 lg:grid-cols-[1.15fr_1fr]">
          {/* Left */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-2xl">
              <img
                src={contactImage}
                alt="Contact"
                className="w-full rounded-2xl object-contain transition duration-500 hover:scale-[1.02]"
              />
            </div>

            <motion.div
              className="mt-8 space-y-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {contactCards.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{
                      y: -5,
                      scale: 1.02,
                      transition: { duration: 0.2 },
                    }}
                    className="flex items-start gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
                  >
                    <div className="rounded-xl bg-[#123458]/10 p-3">
                      <Icon className="text-[#123458]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#123458]">
                        {item.title}
                      </h3>

                      <p className="text-slate-600">{item.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="rounded-3xl bg-slate-50 p-8 shadow-xl"
          >
            <form className="space-y-6">
              <motion.div variants={fadeUp}>
                <label className="mb-2 block font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#123458]"
                />
              </motion.div>

              <motion.div variants={fadeUp}>
                <label className="mb-2 block font-medium">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#123458]"
                />
              </motion.div>

              <motion.div variants={fadeUp}>
                <label className="mb-2 block font-medium">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#123458]"
                />
              </motion.div>

              <motion.button
                variants={fadeUp}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full rounded-xl bg-[#123458] py-4 font-semibold text-white transition hover:bg-[#0E2740]"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;