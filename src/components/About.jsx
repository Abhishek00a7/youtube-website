import React, { useEffect, useState } from "react";
import image from "../assets/logo-red.png";

const About = () => {
  const text = "About Video School by Anjali";
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const speed = isDeleting ? 60 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(text.slice(0, index + 1));
        setIndex(index + 1);

        if (index === text.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setDisplayText(text.slice(0, index - 1));
        setIndex(index - 1);

        if (index === 0) {
          setIsDeleting(false);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [index, isDeleting]);

  return (
    <section className="relative py-24 px-6 text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-red-950/40" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />

      {/* ⬇️ ONLY CHANGE: items-stretch */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-stretch">
        
        {/* LEFT CONTENT — h-full added */}
        <div className="relative h-full p-6 rounded-3xl transition duration-500
          hover:bg-white/5 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.15)]">

          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            {displayText}
            <span className="ml-1 border-r-2 border-red-500 animate-blink" />
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            <strong className="text-white">Video School by Anjali</strong> is
            built with a single mission — to make complex academic concepts
            simple, relatable, and easy to understand for every student.
          </p>

          <p className="text-white/70 mb-6 leading-relaxed">
            Anjali brings a rare blend of{" "}
            <strong className="text-white">strong academic foundation</strong>{" "}
            and{" "}
            <strong className="text-white">
              real-world professional experience
            </strong>
            . She has completed <strong className="text-white">BBA</strong> and{" "}
            <strong className="text-white">BTC</strong>, cleared prestigious
            teaching exams like <strong className="text-white">TET</strong> and{" "}
            <strong className="text-white">CTET</strong>, and further
            strengthened her expertise with an{" "}
            <strong className="text-white">MBA</strong>.
          </p>

          <p className="text-white/70 leading-relaxed">
            Currently, she is working as a{" "}
            <strong className="text-white">Chartered Accountant</strong> in a{" "}
            <strong className="text-white">
              UK-based multinational company
            </strong>
            , bringing global exposure, discipline, and clarity into her
            teaching approach — helping students not just learn, but{" "}
            <strong className="text-white">learn smartly</strong>.
          </p>
        </div>

        {/* RIGHT IMAGE — h-full + center */}
        <div className="flex h-full justify-center md:justify-end items-center">
          <div className="relative group">
            <div
              className="absolute inset-0 rounded-3xl border border-red-500/40
              translate-x-4 translate-y-4 opacity-0
              group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0
              transition-all duration-500"
            />
            <img
              src={image}
              alt="Anjali - Video School"
              className="relative w-80 md:w-96 rounded-3xl shadow-2xl object-cover
              transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Cursor blink */}
      <style>
        {`
          @keyframes blink {
            50% { opacity: 0 }
          }
          .animate-blink {
            animation: blink 1s infinite;
          }
        `}
      </style>
    </section>
  );
};

export default About;
