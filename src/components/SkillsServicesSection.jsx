import servicesImg from "../assets/services.png";

const skills = [
  {
    name: "figma",
    icon: "F",
    bg: "bg-[#ffffff]",
    iconClass: "text-[#f24e1e]",
  },
  {
    name: "Xd",
    icon: "Xd",
    bg: "bg-[#ffffff]",
    iconClass: "bg-[#470137] text-[#ff61f6]",
  },
  {
    name: "Af effects",
    icon: "Ai",
    bg: "bg-[#ffffff]",
    iconClass: "bg-[#330000] text-[#ff9a00]",
  },
  {
    name: "Photoshop",
    icon: "Ps",
    bg: "bg-[#ffffff]",
    iconClass: "bg-[#001e36] text-[#31a8ff]",
  },
  {
    name: "html5",
    icon: "HTML",
    bg: "bg-[#ffffff]",
    iconClass: "text-[#e34f26]",
  },
  {
    name: "CSS3",
    icon: "CSS",
    bg: "bg-[#ffffff]",
    iconClass: "text-[#1572b6]",
  },
];

const services = [
  {
    number: "01",
    title: "User Experience (UX)",
    active: true,
    description:
      "A dedicated UI/UX designer passionate about creating captivating digital experiences. With a keen eye for detail and a love for problem-solving.",
  },
  {
    number: "02",
    title: "Front-End Development",
  },
  {
    number: "03",
    title: "User Experience (UX)",
  },
  {
    number: "04",
    title: "Website Optimization",
  },
  {
    number: "05",
    title: "User Interface (UI) Design",
  },
];

function SkillsServicesSection() {
  return (
    <section id="services" className="w-full bg-[#f7f1ed]">
      {/* SKILLS SECTION */}
      <div className="w-full border-b border-[#ded6d1] px-8 py-[48px] sm:px-12 lg:px-16 xl:px-20">
        <div className="mb-5 flex items-center gap-4">
          <span className="h-[2px] w-[28px] bg-[#333]" />
          <p className="font-display text-[15px] font-bold text-[#303030]">
            Skills
          </p>
        </div>

        <h2 className="font-display max-w-[560px] text-[38px] font-black leading-[1.12] tracking-[-0.8px] text-[#303030] sm:text-[46px] lg:text-[48px]">
          Exploring My <br />
          Diverse Skill Set
        </h2>

        <div className="mt-[35px] grid grid-cols-2 gap-[22px] sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className={`${skill.bg} group flex h-[120px] flex-col items-center justify-center rounded-[16px] shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]`}
            >
              {skill.type === "figma" ? (
                <div className="mb-4 grid h-[34px] w-[23px] grid-cols-2 grid-rows-3">
                   <span className="h-[11px] w-[11px] rounded-l-full rounded-tr-full bg-[#F24E1E]" />
                   <span className="h-[11px] w-[11px] rounded-r-full rounded-tl-full bg-[#FF7262]" />
                   <span className="h-[11px] w-[11px] rounded-l-full bg-[#A259FF]" />
                   <span className="h-[11px] w-[11px] rounded-full bg-[#1ABCFE]" />
                   <span className="h-[11px] w-[11px] rounded-l-full rounded-br-full bg-[#0ACF83]" />
                </div>
             ) : (
                  <div
                 className={`mb-4 flex h-[28px] min-w-[28px] items-center justify-center rounded-[3px] px-1 text-[13px] font-black ${skill.iconClass}`}
                   >
                   {skill.icon}
                   </div>
                )}

              <h3 className="font-display text-[20px] font-bold text-[#303030]">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES SECTION */}
      <div className="w-full px-8 py-[48px] sm:px-12 lg:px-16 xl:px-20">
        <div className="mb-5 flex items-center gap-4">
          <span className="h-[2px] w-[28px] bg-[#333]" />
          <p className="font-display text-[15px] font-bold text-[#303030]">
            My Services
          </p>
        </div>

        <div className="mb-[35px] flex items-start justify-between gap-6">
          <h2 className="font-display max-w-[620px] text-[38px] font-black leading-[1.12] tracking-[-0.8px] text-[#303030] sm:text-[46px] lg:text-[48px]">
            Unmatched Services <br />
            for Your Needs
          </h2>

          <a
            href="#contact"
            className="mt-6 hidden rounded-full bg-[#303030] px-[32px] py-[15px] font-display text-[14px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl sm:inline-flex"
          >
            Start&nbsp; a Project
          </a>
        </div>

        <div className="grid items-start gap-[45px] lg:grid-cols-[46%_54%]">
          <div className="overflow-hidden rounded-[14px]">
            <img
              src={servicesImg}
              alt="UI UX service planning"
              className="h-[390px] w-full object-cover transition duration-500 hover:scale-105 sm:h-[430px] lg:h-[470px]"
            />
          </div>

          <div className="border-t border-[#ded6d1]">
            {services.map((service) => (
              <div
                key={service.number}
                className="border-b border-[#ded6d1] py-[25px]"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="flex items-center gap-3">
                    <span className="h-[2px] w-[22px] bg-[#8b847e]" />
                    <h3 className="font-display text-[23px] font-bold text-[#303030] sm:text-[26px]">
                      {service.title}
                    </h3>
                  </div>

                  <span className="text-[24px] font-medium text-[#b8b4b0]">
                    {service.number}
                  </span>
                </div>

                {service.active && (
                  <div className="mt-4 pl-[35px]">
                    <p className="max-w-[620px] text-[13px] leading-[1.35] text-[#77716d] sm:text-[14px]">
                      {service.description}
                    </p>

                    <div className="mt-4 grid max-w-[520px] grid-cols-2 gap-x-10 gap-y-2 text-[13px] text-[#6f6863]">
                      <p>• Persona</p>
                      <p>• Persona</p>
                      <p>• Persona</p>
                      <p>• Persona</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <a
          href="#contact"
          className="mt-8 inline-flex rounded-full bg-[#303030] px-[32px] py-[15px] font-display text-[14px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl sm:hidden"
        >
          Start&nbsp; a Project
        </a>
      </div>
    </section>
  );
}

export default SkillsServicesSection;