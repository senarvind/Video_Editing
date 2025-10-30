import React from "react";

function EditSamples() {
  const edits = [
    {
      title: "Cinematic Video Edit",
      img: "https://i.ytimg.com/vi/m7ffN8kGJqI/oar2.jpg?sqp=-oaymwEoCJUDENAFSFqQAgHyq4qpAxcIARUAAIhC2AEB4gEKCBgQAhgGOAFAAQ==&rs=AOn4CLBGZvGDZN5MTMHIOmioF_UiVLrDvA",
      desc: "Cinematic color grading and smooth transitions.",
    },
    {
      title: "Music Video Edit",
      img: "https://i.ytimg.com/vi/rpdcZPsCZHk/oardefault.jpg?sqp=-oaymwEoCJUDENAFSFqQAgHyq4qpAxcIARUAAIhC2AEB4gEKCBgQAhgGOAFAAQ==&rs=AOn4CLB9Rio9w-j3Xu2R0m_RMOZniHFaig",
      desc: "Rhythmic cut sync with professional effects.",
    },
     {
      title: "Cinematic Video Edit",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR39R1GdL7YUzhYLC0pxtfAT0s_9ke58eZUDg&s",
      desc: "Cinematic color grading and smooth transitions.",
    },
    {
      title: "Music Video Edit",
      img: "https://media.licdn.com/dms/image/v2/D4D22AQGofym73HOTcg/feedshare-shrink_800/feedshare-shrink_800/0/1699428209335?e=2147483647&v=beta&t=NJD-S2SQCM26wVk-3BVy0JLk0RYGfPhgc9aIpPQlwh8",
      desc: "Rhythmic cut sync with professional effects.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-black p-8">
      <h1 className="text-3xl font-bold text-center mb-6">Edit Samples</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {edits.map((e, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow hover:shadow-md transition p-4"
          >
            <img
              src={e.img}
              alt={e.title}
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{e.title}</h2>
            <p className="text-gray-600">{e.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EditSamples;
