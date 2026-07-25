import Container from "../common/Container";
import contactImage from "../../assets/images/contact.jpg";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <span className="font-semibold uppercase tracking-[3px] text-[#D4A017]">
            Contact Us
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#123458]">
            We'd Love to Hear From You
          </h2>

          <p className="mt-6 text-slate-600 leading-8">
            Have questions about admissions or our programs? Reach out to us and
            our team will be happy to assist you.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
         <img
  src={contactImage}
  alt="Contact"
  className="w-full rounded-3xl object-contain bg-white shadow-xl"
/>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-5 rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="rounded-xl bg-[#123458]/10 p-3">
                  <Phone className="text-[#123458]" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#123458]">
                    Phone
                  </h3>
                  <p className="text-slate-600">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="rounded-xl bg-[#123458]/10 p-3">
                  <Mail className="text-[#123458]" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#123458]">
                    Email
                  </h3>
                  <p className="text-slate-600">
                    info@dettroin.edu.in
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="rounded-xl bg-[#123458]/10 p-3">
                  <MapPin className="text-[#123458]" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#123458]">
                    Address
                  </h3>
                  <p className="text-slate-600">
                    123 School Road,
                    <br />
                    Bhopal, Madhya Pradesh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-3xl bg-slate-50 p-8 shadow-lg">
            <form className="space-y-6">
              <div>
                <label className="mb-2 block font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#123458]"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#123458]"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#123458]"
                ></textarea>
              </div>

              <button
                className="w-full rounded-xl bg-[#123458] py-4 font-semibold text-white transition hover:bg-[#0E2740]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;