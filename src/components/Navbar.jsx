import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ name = "Your Name" }) {
  const [open, setOpen] = useState(false);

  // Close on Escape and stop the page scrolling behind the menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* page background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10"
        style={{ background: "#161616" }}
      />

      <header
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between py-6 text-white"
        style={{ paddingInline: "3vw" }}
      >
        {/* glass that fades out into the page, so there is no hard edge */}
        {!open && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-[#161616] to-transparent backdrop-blur-md mask-[linear-gradient(to_bottom,black_40%,transparent)]"
          />
        )}
        <a
          href="#"
          onClick={() => setOpen(false)}
          className="text-lg font-medium"
        >
          {name}
        </a>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="text-lg text-gray-400 transition-colors hover:text-white"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <nav
        id="site-menu"
        aria-label="Main"
        style={{
          background: "#161616",
          paddingInline: "3vw",
          transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)",
        }}
        className={`fixed inset-0 z-40 overflow-y-auto pb-8 pt-24 text-white transition-all duration-700 motion-reduce:transition-none ${
          open ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        {LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="group relative flex items-end border-b border-gray-700"
            style={{ gap: "1.5vw", paddingTop: "1.5vw" }}
          >
            <span
              className="text-base"
              style={{ color: "#2ee676", paddingBottom: "2vw" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* overflow-hidden is the mask the label rises out of */}
            <span className="block overflow-hidden">
              <span
                style={{
                  fontSize: "clamp(2.5rem, 10vw, 9rem)",
                  lineHeight: 1.05,
                  transitionDelay: open ? `${450 + i * 120}ms` : "0ms",
                }}
                className={`block whitespace-nowrap font-medium uppercase tracking-tighter transition-all duration-700 ease-out motion-reduce:transition-none ${
                  open ? "translate-y-0" : "translate-y-full"
                }`}
              >
                {link.label}
              </span>
            </span>

            <ArrowUpRight
              aria-hidden="true"
              className="ml-auto shrink-0 self-center"
              style={{
                color: "#2ee676",
                width: "clamp(1.8rem, 4.5vw, 4rem)",
                height: "clamp(1.8rem, 4.5vw, 4rem)",
              }}
            />

            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 transition-all duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
              style={{ background: "#2ee676" }}
            />
          </a>
        ))}
      </nav>
    </>
  );
}
