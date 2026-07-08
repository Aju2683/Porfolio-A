import { useState } from "react";
import testimonialImg from "../assets/testimonial.png";

const testimonials = [
  {
    name: "Carolyn Willms",
    role: "Global Accountability Officer",
    text: "Working with Randa was an absolute pleasure! Her exceptional talent in UI/UX design truly shone through in every aspect of our project. Not only did she demonstrate a deep understanding of user needs, but she also solved every design challenge beautifully.",
    image: testimonialImg,
  },
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    text: "The design process was smooth, creative, and very professional. The final UI was clean, user-friendly, and matched our brand perfectly.",
    image: testimonialImg,
  },
  {
    name: "Michael Brown",
    role: "Creative Director",
    text: "A great experience from start to finish. The attention to detail and the quality of the final interface were excellent.",
    image: testimonialImg,
  },
];

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = testimonials[activeIndex];

  function handlePrevious() {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  }

  const displayNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(testimonials.length).padStart(2, "0");

  return (
    <section id="testimonials" className="w-full bg-[#f7f1ed]">
      <div className="w-full border-b border-[#ded6d1] px-8 py-[58px] sm:px-12 lg:px-16 xl:px-20">
        <div className="mb-[48px] flex items-start justify-between gap-6">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-[28px] bg-[#333]" />
              <p className="font-display text-[17px] font-bold text-[#303030]">
                Testimonials
              </p>
            </div>

            <h2 className="font-display max-w-[620px] text-[42px] font-black leading-[1.18] tracking-[-1px] text-[#303030] sm:text-[58px] lg:text-[64px]">
              what Our Client <br />
              Says
            </h2>
          </div>

          <a
            href="#contact"
            className="mt-[55px] hidden rounded-full bg-[#303030] px-[42px] py-[18px] font-display text-[17px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl sm:inline-flex"
          >
            Become a Client
          </a>
        </div>

        <div className="grid items-end gap-[55px] lg:grid-cols-[48%_52%]">
          {/* LEFT TESTIMONIAL CARD */}
          <div className="relative">
            <div className="rounded-[18px] bg-white px-[32px] py-[38px] shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] sm:px-[42px]">
              <div className="grid gap-6 sm:grid-cols-[55px_1fr]">
                <div className="font-display text-[90px] font-black leading-none text-[#e5e1dd]">
                  “
                </div>

                <div>
                  <p className="max-w-[520px] text-[18px] font-medium leading-[1.65] text-[#303030]">
                    {current.text}
                  </p>
                </div>
              </div>

              <div className="mt-[34px]">
                <h3 className="text-[30px] font-extrabold leading-none text-[#303030]">
                  {current.name}
                </h3>
                <p className="mt-2 text-[14px] font-medium text-black">
                  {current.role}
                </p>
              </div>
            </div>

            {/* SLIDER CONTROLS */}
            <div className="mt-[34px] flex items-center justify-center gap-[34px]">
              <button
                onClick={handlePrevious}
                className="text-[44px] font-light leading-none text-[#303030] transition hover:-translate-x-1"
                aria-label="Previous testimonial"
              >
                ‹
              </button>

              <div className="flex items-end gap-2">
                <div className="mb-8 text-[11px] font-medium leading-none text-[#303030]">
                  Swipe
                </div>

                <div className="flex items-end gap-2">
                  <span className="text-[42px] font-light leading-none text-[#303030]">
                    {displayNumber}
                  </span>
                  <span className="pb-1 text-[15px] text-[#303030]">
                    / {totalNumber}
                  </span>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="text-[44px] font-light leading-none text-[#303030] transition hover:translate-x-1"
                aria-label="Next testimonial"
              >
                ›
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="overflow-hidden rounded-[18px] border border-[#6f6f6f] bg-[#d9e4e2]">
            <img
              src={current.image}
              alt={current.name}
              className="h-[430px] w-full object-contain object-center transition duration-500 sm:h-[560px] lg:h-[620px]"
              />
          </div>
        </div>

        <a
          href="#contact"
          className="mt-8 inline-flex rounded-full bg-[#303030] px-[42px] py-[18px] font-display text-[17px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl sm:hidden"
        >
          Become a Client
        </a>
      </div>
    </section>
  );
}

export default TestimonialsSection;