import React from "react";

function OtherSamples() {
  const others = [
    {
      title: "Poster Design",
      img: "https://i.ytimg.com/vi/TzBtaoxGeFg/maxresdefault.jpg",
      desc: "Creative poster designs for brands and artists.",
    },
    {
      title: "Thumbnail Design",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFxn1SfNGR3N8IKwnHlflB_Cce6ykXIc00rw&s",
      desc: "Catchy YouTube thumbnails for better engagement.",
    },
    {
      title: "Poster Design",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiyAbatIFRfGEAwnfpFBvMFNLlR2UY7Zw-kA&s",
      desc: "Creative poster designs for brands and artists.",
    },
    {
      title: "Thumbnail Design",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZqY-ejZy59DVyix-3_M2qOp7kyQ1rFkoptA&s",
      desc: "Catchy YouTube thumbnails for better engagement.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-black p-8">
      <h1 className="text-3xl font-bold text-center mb-6">Other Works Samples</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {others.map((o, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow hover:shadow-md transition p-4"
          >
            <img
              src={o.img}
              alt={o.title}
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{o.title}</h2>
            <p className="text-gray-600">{o.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OtherSamples;
