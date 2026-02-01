const subjects = [
  {
    title: "Mathematics",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb",
    description:
      "Concept-based learning with step-by-step problem solving and exam-focused practice.",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Science",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d",
    description:
      "Clear explanations of Physics, Chemistry, and Biology with real-life examples.",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    title: "General Studies",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353",
    description:
      "Strong foundation in general awareness, reasoning, and conceptual clarity.",
    gradient: "from-yellow-500 to-orange-600",
  },
  {
    title: "Exam Preparation",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    description:
      "Focused preparation for school exams, TET, CTET, and competitive exams.",
    gradient: "from-red-500 to-pink-600",
  },
];

const Subjects = () => {
  return (
    <section className="relative py-24 px-6 text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-red-950/40" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16">
          Subjects Covered
        </h2>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className="group relative rounded-3xl overflow-hidden
              bg-white/[0.03] border border-white/10
              transition-all duration-500
              hover:-translate-y-3
              hover:shadow-[0_30px_80px_rgba(255,255,255,0.18)]"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={subject.image}
                  alt={subject.title}
                  className="h-full w-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110"
                />

                {/* Dark overlay */}
                <div
                  className="absolute inset-0 bg-black/40
                  opacity-0 group-hover:opacity-100
                  transition duration-500"
                />

                {/* Gradient glow */}
                <div
                  className={`absolute inset-0 opacity-0 blur-2xl
                  bg-gradient-to-br ${subject.gradient}
                  group-hover:opacity-30 transition duration-500`}
                />
              </div>

              {/* Content */}
              <div className="relative p-6">
                <h3 className="text-lg font-semibold mb-2">
                  {subject.title}
                </h3>

                <p
                  className="text-sm text-white/70
                  opacity-0 translate-y-4
                  group-hover:opacity-100 group-hover:translate-y-0
                  transition-all duration-500"
                >
                  {subject.description}
                </p>

                <span
                  className="inline-block mt-4 text-sm font-medium text-white/80
                  opacity-0 group-hover:opacity-100 transition duration-500"
                >
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subjects;
