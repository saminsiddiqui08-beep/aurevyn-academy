export function FooterWordmark() {
  return (
    <div aria-hidden className="footer-wordmark relative mt-10 select-none" data-footer-wordmark>
      <div className="flex justify-between px-[1.5vw] font-sans text-[18.6vw] leading-[0.78] font-medium tracking-[-0.02em] text-fg">
        {"AUREVYN".split("").map((letter, index) => (
          <span key={index} className="block overflow-hidden pb-[0.02em]">
            <span className="wordmark-letter block" style={{ ["--i" as string]: index }}>
              {letter}
            </span>
          </span>
        ))}
      </div>
      <svg
        className="footer-contour block h-[3vw] min-h-4 w-full text-teal"
        viewBox="0 0 1000 30"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          data-draw-line
          d="M0 18 C120 6 210 26 330 16 S560 4 690 15 S880 27 1000 12"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
