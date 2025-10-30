import React from "react";

function ShootSamples() {
  const samples = [
    {
      title: "Outdoor Fashion Shoot",
      img: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=600&q=80",
      desc: "Professional outdoor shoot with creative framing.",
    },
    {
      title: "Wedding Photography",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      desc: "Capturing emotions and timeless wedding moments.",
    },
    {
      title: "Outdoor Fashion Shoot",
      img: "https://resource.flexclip.com/pages/learn-center/video-editor-with-template/video-editor-with-template-for-mobile-lumafusion.webp",
      desc: "Professional outdoor shoot with creative framing.",
    },
    {
      title: "Wedding Photography",
      img: "https://www.shutterstock.com/image-photo/young-editor-works-home-office-260nw-2321499547.jpg",
      desc: "Capturing emotions and timeless wedding moments.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-black p-8">
      <h1 className="text-3xl font-bold text-center mb-6">Shoot Samples</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {samples.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow hover:shadow-md transition p-4"
          >
            <img
              src={s.img}
              alt={s.title}
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShootSamples;
