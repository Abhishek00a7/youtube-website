import { useEffect, useState } from "react";
import playIcon from "../assets/logo.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40
      ${scrolled ? "bg-black/80" : "bg-black/40"}
      backdrop-blur-xl border-b border-white/10`}
    >
      <div className="relative max-w-7xl mx-auto h-16 px-6 flex items-center justify-between overflow-visible">
        <div className="absolute left-6 inset-y-0 flex items-center z-50 pt-3.5">
          <img
            src={playIcon}
            alt="Video School by Anjali"
            className="h-[220px] w-auto object-contain drop-shadow-2xl brightness-110"
          />
        </div>

        <div className="w-48" />

        <ul className="hidden md:flex items-center gap-12 text-sm font-medium text-white">
          {["Home", "Courses", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="relative cursor-pointer text-white/70 hover:text-white transition
              after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2
              after:w-0 after:h-[2px] after:bg-red-500
              after:transition-all hover:after:w-full"
            >
              {item}
            </li>
          ))}
        </ul>

        <a
          href="https://www.youtube.com/@videoschoolbyanjali"
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex px-6 py-2 rounded-full
          bg-red-600 text-white font-semibold shadow-lg
          hover:bg-red-500 transition"
        >
          Subscribe
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-white z-50"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="px-6 pb-6 flex flex-col gap-5 text-sm font-medium text-white">
          {["Home", "Courses", "About", "Contact"].map((item) => (
            <li key={item} className="text-white/80 hover:text-white">
              {item}
            </li>
          ))}

          <a
            href="https://www.youtube.com/@videoschoolbyanjali"
            target="_blank"
            rel="noreferrer"
            className="mt-4 text-center bg-red-600 py-3 rounded-full font-semibold"
          >
            Subscribe
          </a>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
