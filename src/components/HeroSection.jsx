import profileImg from "../assets/profile.png";

function HeroSection() {
  return (
    <main id="home" className="bg-[#f7f1ed]">
      <section className="relative min-h-[590px] w-full overflow-hidden border-b border-[#ded6d1] px-8 py-[45px] sm:px-12 lg:px-16 xl:px-20">
        <div className="grid h-full items-center gap-10 lg:grid-cols-[48%_52%]">
          {/* LEFT CONTENT */}
          <div className="animate-fade-up relative z-10">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[2px] w-[28px] bg-[#333]" />
              <span className="font-display text-[23px] font-bold">
                Portfolio
              </span>
            </div>

            <h1 className="font-display max-w-[520px] text-[58px] font-black leading-[1.25] tracking-[-1.5px] text-[#303030] sm:text-[70px] lg:text-[72px] xl:text-[78px]">
              Loujain <br />
              Muhammed
            </h1>

            <p className="mt-5 max-w-[455px] text-[20px] font-medium leading-[1.15] text-[#626262]">
              Welcome to &apos;Designing where innovation knows no bounds. With a
              passion for pushing the boundaries of UI/UX design.
            </p>

            <div className="relative mt-[28px] flex h-[88px] max-w-[500px] items-center justify-center border-2 border-[#7a7875] bg-transparent">
              <span className="absolute -left-[10px] -top-[10px] h-[18px] w-[16px] border-2 border-[#7a7875] bg-[#f7c85b]" />
              <span className="absolute -right-[10px] -top-[10px] h-[18px] w-[16px] border-2 border-[#7a7875] bg-[#f7c85b]" />
              <span className="absolute -bottom-[10px] -left-[10px] h-[18px] w-[16px] border-2 border-[#7a7875] bg-[#f7c85b]" />
              <span className="absolute -bottom-[10px] -right-[10px] h-[18px] w-[16px] border-2 border-[#7a7875] bg-[#f7c85b]" />

              <h2 className="text-center text-[38px] font-extrabold tracking-wide text-[#303030] sm:text-[50px]">
                UI-UX Designer
              </h2>
            </div>

            <a
              href="#contact"
              className="mt-[34px] inline-flex rounded-full bg-[#111] px-[42px] py-[18px] font-display text-[17px] font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Become a Client
            </a>
          </div>

          {/* RIGHT IMAGE CONTENT */}
          <div className="relative ml-auto h-[500px] w-full max-w-[620px] lg:h-[525px]">
            <div className="animate-float absolute right-[65px] top-0 h-[500px] w-[385px] rounded-[50%] border border-[#6f6f6f] p-[10px] sm:w-[405px] lg:h-[515px] lg:w-[420px]">
              <div className="h-full w-full overflow-hidden rounded-[50%] bg-[#c5dde1]">
                <img
                  src={profileImg}
                  alt="Portfolio profile"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <a
              href="#contact"
              className="absolute right-0 top-[35px] z-20 rounded-full border border-[#4b4b4b] bg-[#f7f1ed] px-[18px] py-[10px] font-display text-[15px] text-[#333] shadow-[6px_7px_0_#2b2b2b] transition hover:-translate-y-1"
            >
              Let&apos;s Connect
            </a>

            
           {/* Center yellow heart circle */}
             <div className="absolute left-[-22%] top-[255px] z-20 hidden h-[92px] w-[92px] -translate-x-1/2 items-center justify-center lg:flex">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                   <defs>
                      <path
                        id="circlePath"
                        d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                       />
                    </defs>

                <text className="fill-[#333] text-[10px] tracking-[2px]">
                  <textPath href="#circlePath">
                    come to my world • here is portfolio •
                   </textPath>
                   </text>
                 </svg>

              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[24px] text-[#f7c24d]">
                    ♥
              </span>
            </div>

            {/* Testimonial box */}
            <div className="absolute bottom-[2px] left-[75px] z-30 max-w-[260px] rounded-[14px] border border-[#4b4b4b] bg-[#f7f1ed] px-5 py-3 text-center font-display text-[14px] leading-[1.15] text-[#333] shadow-[6px_7px_0_#2b2b2b]">
              Working with Randa for our UI/UX design needs was an absolute
              game-changer for our project.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HeroSection;
