const RIBBON_PHRASES = [
  "Beyond Living",
  "Into Architecture",
  "Natural Travertine",
  "Burmese Teak",
  "Coimbatore · India",
  "Passive Shade",
  "Infinity Water Courts",
];

export function KineticRibbon() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#85877E]/25 bg-[#151713] py-6 select-none"
    >
      <div className="animate-ribbon flex w-max items-center whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {RIBBON_PHRASES.map((phrase, idx) => (
              <div key={`${dup}-${phrase}`} className="flex items-center">
                <span
                  className={
                    idx % 2 === 0
                      ? "px-8 font-serif text-2xl tracking-[0.04em] text-[#F2F0E9]/85 sm:text-3xl"
                      : "px-8 font-serif text-2xl italic tracking-[0.04em] text-[#B7A17A] sm:text-3xl"
                  }
                >
                  {phrase}
                </span>
                <span className="h-1 w-1 bg-[#B7A17A]/60" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
