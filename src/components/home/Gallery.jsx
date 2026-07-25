import Container from "../common/Container";

import img1 from "../../assets/images/gallery-1.jpg";
import img2 from "../../assets/images/gallery-2.jpg";
import img3 from "../../assets/images/gallery-3.jpg";
import img4 from "../../assets/images/gallery-4.jpg";
import img5 from "../../assets/images/gallery-5.jpg";
import img6 from "../../assets/images/gallery-6.jpg";

const images = [
  {
    src: img1,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: img2,
    className: "",
  },
  {
    src: img3,
    className: "",
  },
  {
    src: img4,
    className: "",
  },
  {
    src: img5,
    className: "",
  },
  {
    src: img6,
    className: "md:col-span-4",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-[3px] text-[#D4A017]">
            Gallery
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#123458]">
            Moments That Inspire Learning
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Explore our vibrant campus, engaging classrooms, cultural events,
            sports activities, and memorable student experiences.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-4 auto-rows-[220px]">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group overflow-hidden rounded-3xl ${image.className}`}
            >
              <img
                src={image.src}
                alt={`Gallery ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Gallery;