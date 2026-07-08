import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";

const projects = [
  {
    id: "01",
    title: "Portfolio",
    tags: ["UI-UX Designer", "Product Design"],
    image: project1,
  },
  {
    id: "02",
    title: "fashion App",
    tags: ["UI-UX Designer", "Product Design"],
    image: project2,
  },
  {
    id: "03",
    title: "Real State web",
    tags: ["UI-UX Designer", "Product Design"],
    image: project3,
  },
  {
    id: "03",
    title: "Management Web",
    tags: ["Ui Design", "Prototyping"],
    image: project4,
  },
  {
    id: "04",
    title: "fashion App",
    tags: ["UI-UX Designer", "Product Design"],
    image: project5,
  },
  {
    id: "06",
    title: "Pet App",
    tags: ["UI-UX Designer", "Product Design"],
    image: project6,
  },
];

function ProjectsSection() {
  return (
    <section id="portfolio" className="w-full bg-[#f7f1ed]">
      <div className="w-full border-b border-[#ded6d1] px-8 py-[48px] sm:px-12 lg:px-16 xl:px-20">
        <div className="mb-[28px] flex items-start justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-4">
              <span className="h-[2px] w-[28px] bg-[#333]" />
              <p className="font-display text-[15px] font-bold text-[#303030]">
                Latest Projects
              </p>
            </div>

            <h2 className="font-display text-[38px] font-black leading-[1.1] tracking-[-0.8px] text-[#303030] sm:text-[46px] lg:text-[48px]">
              Projects and <br />
              practice
            </h2>
          </div>

          <a
            href="#"
            className="mt-8 hidden rounded-full bg-[#111] px-[34px] py-[14px] font-display text-[14px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:inline-flex"
          >
            See More
          </a>
        </div>

        <div className="grid grid-cols-1 gap-[28px] md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={`${project.title}-${index}`}
              className="group rounded-[18px] bg-white px-[26px] py-[24px] shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)]"
            >
              <p className="mb-3 text-[24px] font-medium text-[#b8b4b0]">
                {project.id}
              </p>

              <h3 className="mb-4 text-[22px] font-medium text-[#77716d]">
                {project.title}
              </h3>

              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#c8c0ba] px-3 py-[5px] font-display text-[10px] text-[#5f5a56]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="h-[245px] overflow-hidden rounded-[8px] bg-[#f2eeeb] sm:h-[270px] lg:h-[250px] xl:h-[285px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              <a
                href="#"
                className="mt-4 inline-flex rounded-full bg-[#050505] px-[16px] py-[8px] font-display text-[11px] font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#303030]"
              >
                View project
              </a>
            </article>
          ))}
        </div>

        <a
          href="#"
          className="mt-8 inline-flex rounded-full bg-[#111] px-[34px] py-[14px] font-display text-[14px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:hidden"
        >
          See More
        </a>
      </div>
    </section>
  );
}

export default ProjectsSection;