import { useState } from "react";

function ContactFooterSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setSuccess("Please fill required fields.");
      return;
    }

    setSuccess("Message sent successfully!");

    setForm({
      name: "",
      phone: "",
      email: "",
      message: "",
    });
  }

  return (
    <>
      {/* TOP DARK CTA */}
      <section id="contact" className="w-full bg-[#303030]">
        <div className="relative flex min-h-[400px] w-full items-center justify-center overflow-hidden px-8 py-14 sm:px-12 lg:px-16 xl:px-20">
          {/* background circles */}
          <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />

          {/* stars */}
          <span className="absolute left-[13%] top-[72%] text-[46px] text-white/70">
            ✦
          </span>
          <span className="absolute right-[10%] top-[28%] text-[42px] text-white/70">
            ✦
          </span>

          <div className="relative z-10 text-center">
            <h2 className="font-display text-[38px] font-black leading-tight text-[#f7f1ed] sm:text-[52px]">
              Let&apos;s Get In Touch
            </h2>

            <a
              href="#contact-form"
              className="mt-8 inline-flex rounded-full bg-[#f7f1ed] px-[62px] py-[16px] font-display text-[15px] font-bold text-[#303030] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Become a Client
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="w-full bg-[#f7f1ed]">
        <div className="w-full border-b border-[#ded6d1] px-8 py-[64px] sm:px-12 lg:px-16 xl:px-20">
          <div className="grid items-center gap-[70px] lg:grid-cols-[48%_52%]">
            {/* LEFT CONTENT */}
            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-[2px] w-[28px] bg-[#333]" />
                <p className="font-display text-[17px] font-bold text-[#303030]">
                  Testimonials
                </p>
              </div>

              <h2 className="font-display max-w-[420px] text-[42px] font-black leading-[1.15] tracking-[-1px] text-[#303030] sm:text-[58px]">
                Let&apos;s Get in <br />
                Touch
              </h2>

              <p className="mt-8 max-w-[520px] font-display text-[21px] leading-[1.35] text-[#8a817a]">
                Have a question, feedback, or interested in collaborating?
                <br />
                We&apos;d love to hear from you!
              </p>

              <div className="mt-8">
                <h3 className="mb-4 text-[22px] font-bold text-[#303030]">
                  Follow
                </h3>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-[#9f9690] px-4 py-2 font-display text-[12px] text-[#5f5854] transition hover:-translate-y-1 hover:bg-white"
                  >
                    ◎ Medium
                  </a>

                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-[#9f9690] px-4 py-2 font-display text-[12px] text-[#5f5854] transition hover:-translate-y-1 hover:bg-white"
                  >
                    ◉ Dripple
                  </a>

                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-[#9f9690] px-4 py-2 font-display text-[12px] text-[#5f5854] transition hover:-translate-y-1 hover:bg-white"
                  >
                    ◌ Behance
                  </a>
                </div>
              </div>
            </div>

            {/* FORM */}
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="ml-auto w-full max-w-[510px] rounded-[22px] border border-[#e2dad5] bg-[#f7f1ed] px-[34px] py-[42px]"
            >
              {success && (
                <p className="mb-5 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#303030]">
                  {success}
                </p>
              )}

              <label className="block">
                <span className="font-display text-[13px] text-[#8a817a]">
                  Name
                </span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-2 w-full border-b border-[#ded6d1] bg-transparent py-3 outline-none"
                />
              </label>

              <div className="mt-7 grid gap-7 sm:grid-cols-2">
                <label className="block">
                  <span className="font-display text-[13px] text-[#8a817a]">
                    Phone
                  </span>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-[#ded6d1] bg-transparent py-3 outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-display text-[13px] text-[#8a817a]">
                    Email
                  </span>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-[#ded6d1] bg-transparent py-3 outline-none"
                  />
                </label>
              </div>

              <label className="mt-7 block">
                <span className="font-display text-[13px] text-[#8a817a]">
                  Message
                </span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="2"
                  className="mt-2 w-full resize-none border-b border-[#ded6d1] bg-transparent py-3 outline-none"
                />
              </label>

              <button className="mt-8 rounded-full bg-[#303030] px-[42px] py-[17px] font-display text-[16px] font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-black hover:shadow-xl">
                Send a Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#f7f1ed]">
        <div className="flex w-full flex-col gap-8 px-8 py-[38px] sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16 xl:px-20">
          <p className="text-[13px] font-medium text-[#77716d]">
            All rights reserved by the user frameup.io.
          </p>

          <nav className="flex flex-wrap gap-8 font-display text-[15px] text-[#303030]">
            <a href="#">Pages</a>
            <a href="#">Pages</a>
            <a href="#">Pages</a>
            <a href="#">Pages</a>
            <a href="#">Pages</a>
          </nav>

          <div className="flex items-center gap-5 text-[22px] text-[#77716d]">
            <a href="#" className="transition hover:text-black">
              ⓕ
            </a>
            <a href="#" className="transition hover:text-black">
              𝕏
            </a>
            <a href="#" className="transition hover:text-black">
              ◎
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default ContactFooterSection;