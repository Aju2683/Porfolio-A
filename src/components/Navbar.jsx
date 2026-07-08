import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "About", "Services", "portfolio", "blog", "contact"];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#ded6d1] bg-[#f7f1ed]/95 backdrop-blur-md">
      <div className="relative flex h-[70px] w-full items-center justify-between px-8 sm:px-12 lg:px-16 xl:px-20">
        <a href="#" className="text-[22px] font-semibold tracking-tight">
          logo
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[38px] md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-[15px] font-medium transition hover:text-black ${
                item === "Home" ? "font-bold text-black" : "text-[#252525]"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-[#282828] px-[22px] py-[10px] text-[13px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black md:inline-flex"
        >
          Let&apos;s Connect
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-[#cfc5bf] px-3 py-1.5 text-lg md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-[70px] z-40 border-b border-[#ded6d1] bg-[#f7f1ed] px-8 py-5 shadow-xl md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold"
                >
                  {item}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="w-fit rounded-full bg-[#282828] px-5 py-2 text-sm font-semibold text-white"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;