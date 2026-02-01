import youtubeMock from "../assets/youtube.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-6 text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-red-950/40" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-600/20 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT — TEXT (UNCHANGED) */}
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight opacity-0 animate-fadeUp delay-200">
            Learn <span className="text-red-500">Smarter</span>, Not Harder
          </h1>

          <h3 className="text-lg md:text-2xl font-light mb-4 text-white/80 opacity-0 animate-fadeUp delay-400">
            Video School by Anjali
          </h3>

          <p className="max-w-xl mb-10 text-white/70 opacity-0 animate-fadeUp delay-600">
            High-quality educational videos for school students and competitive
            exam preparation — simple, clear, and effective.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 opacity-0 animate-fadeUp delay-800">
            <a
              href="https://www.youtube.com/@videoschoolbyanjali"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3 rounded-full
              bg-red-600 font-semibold shadow-lg
              hover:bg-red-500 hover:scale-105 transition"
            >
              {/* YouTube Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                className="w-5 h-5"
              >
                <path d="M23.498 6.186a2.958 2.958 0 0 0-2.08-2.093C19.623 3.5 12 3.5 12 3.5s-7.623 0-9.418.593A2.958 2.958 0 0 0 .502 6.186 30.093 30.093 0 0 0 0 12a30.093 30.093 0 0 0 .502 5.814 2.958 2.958 0 0 0 2.08 2.093C4.377 20.5 12 20.5 12 20.5s7.623 0 9.418-.593a2.958 2.958 0 0 0 2.08-2.093A30.093 30.093 0 0 0 24 12a30.093 30.093 0 0 0-.502-5.814ZM9.75 15.568V8.432L15.818 12 9.75 15.568Z" />
              </svg>
              Subscribe on YouTube
            </a>

            <button className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-white/30 text-white/80 hover:text-white hover:bg-white/10 transition">
              Explore Courses
            </button>
          </div>
        </div>

        {/* RIGHT — IMAGE (ONLY ZOOM + YOUTUBE ICON) */}
        <a
          href="https://www.youtube.com/@videoschoolbyanjali"
          target="_blank"
          rel="noreferrer"
          className="relative flex justify-center group"
        >
          <div
            className="relative rounded-3xl overflow-hidden
            shadow-[0_40px_120px_rgba(255,0,0,0.4)]
            transition-transform duration-700
            group-hover:scale-105"
          >
            <img
              src={youtubeMock}
              alt="YouTube Channel Preview"
              className="w-full max-w-2xl object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />

            {/* YouTube ICON (NO RED CIRCLE) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                className="w-20 h-20 opacity-90"
              >
                <path d="M23.498 6.186a2.958 2.958 0 0 0-2.08-2.093C19.623 3.5 12 3.5 12 3.5s-7.623 0-9.418.593A2.958 2.958 0 0 0 .502 6.186 30.093 30.093 0 0 0 0 12a30.093 30.093 0 0 0 .502 5.814 2.958 2.958 0 0 0 2.08 2.093C4.377 20.5 12 20.5 12 20.5s7.623 0 9.418-.593a2.958 2.958 0 0 0 2.08-2.093A30.093 30.093 0 0 0 24 12a30.093 30.093 0 0 0-.502-5.814ZM9.75 15.568V8.432L15.818 12 9.75 15.568Z" />
              </svg>
            </div>
          </div>
        </a>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-fadeUp {
            animation: fadeUp 0.8s ease forwards;
          }

          .delay-200 { animation-delay: 0.2s; }
          .delay-400 { animation-delay: 0.4s; }
          .delay-600 { animation-delay: 0.6s; }
          .delay-800 { animation-delay: 0.8s; }
        `}
      </style>
    </section>
  );
};

export default Hero;
