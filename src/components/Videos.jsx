const videoIds = [
  "VIDEO_ID_1",
  "VIDEO_ID_2",
  "VIDEO_ID_3",
];

const Videos = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Videos
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {videoIds.map((id, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition"
            >
              <iframe
                className="w-full h-52 rounded-xl"
                src={`https://www.youtube.com/embed/${id}`}
                title="YouTube Video"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;
