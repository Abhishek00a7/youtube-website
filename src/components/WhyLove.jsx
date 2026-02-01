const reasons = [
  "Easy explanations",
  "Exam-focused learning",
  "Beginner-friendly",
  "Regular study content",
  "Trusted by students",
];

const WhyLove = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Students Love This Channel
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:-translate-y-1 transition"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyLove;
