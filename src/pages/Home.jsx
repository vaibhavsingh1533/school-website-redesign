import Hero from "../components/home/Hero";
import WhyChooseUs from "../components/home/WhyChooseUs";
import About from "../components/home/About";
import Programs from "../components/home/Programs";
import CampusLife from "../components/home/CampusLife";
import Gallery from "../components/home/Gallery";
import Admission from "../components/home/Admission";
import Contact from "../components/home/Contact";

function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <About />
      <Programs />
      <CampusLife />
      <Gallery />
      <Admission />
      <Contact />
    </>
  );
}

export default Home;