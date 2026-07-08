function BrandStrip() {
  const brands = [
    "verizon✓",
    "Lenovo",
    "✣ slack",
    "▶ YouTube",
    "amazon",
    "Google",
    "▦ Microsoft",
  ];

  return (
    <section className="w-full bg-[#f7f1ed]">
      <div className="w-full border-b border-[#ded6d1] px-8 py-[52px] sm:px-12 lg:px-16 xl:px-20">
        <div className="mb-[42px] flex items-center gap-4">
          <span className="h-[2px] w-[28px] bg-[#333]" />
          <p className="font-display text-[22px] font-bold text-[#303030]">
            + 240 satisfied clients
          </p>
        </div>

        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-8 text-[#b5b1ad] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {brands.map((brand) => (
            <div
              key={brand}
              className="select-none text-center text-[25px] font-bold tracking-[-1px] opacity-90 grayscale transition hover:-translate-y-1 hover:text-[#303030]"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandStrip;