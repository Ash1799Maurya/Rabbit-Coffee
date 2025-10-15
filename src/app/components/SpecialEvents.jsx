"use client";

import { Rye, Open_Sans } from "next/font/google";

const ryeFont = Rye({ subsets: ["latin"], weight: "400" });
const openSansFont = Open_Sans({ subsets: ["latin"], weight: "400" });

export default function SpecialEvents() {
  const features = [
    {
      src: "/Cake.png",
      text: "Private parties or full venue buyouts",
    },
    {
      src: "/Food.png",
      text: "Custom food & drink packages available",
    },
    {
      src: "/Game.png",
      text: "Game room, patio, and bar seating options",
    },
    {
      src: "/Music.png",
      text: "Regular live music, themed nights & community events",
    },
  ];

  return (
    <section className="bg-[#e9e3d7] text-[#1a1a1a] py-20 px-6 md:px-16 relative overflow-hidden brush-paint-image-top">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-center md:items-stretch">
        <div className="flex-1 overflow-hidden">
          <img
            src="/SpecialEvents.jpg"
            alt="Bar setup for special events"
            className="w-full h-auto max-h-[500px] md:object-contain"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <h2
            className={`text-3xl md:text-4xl font-bold uppercase mb-4 tracking-wide ${ryeFont.className}`}
          >
            Special Events
          </h2>
          <p className="text-gray-700 mb-4">
            From Private Parties to Live Happenings—We’ve Got You Covered
          </p>
          <p className="text-gray-800 mb-4">
            Planning a birthday bash, team happy hour, or private dinner? Rabbit’s Foot is the
            perfect place to host—offering flexible spaces, custom menus, and the kind of vibe your
            guests will remember.
          </p>
          <p className="text-gray-800 mb-8">
            And if you're just looking for a good time, check out our{" "}
            <strong>live music nights</strong>, <strong>trivia events</strong>, and other happenings
            right here at the brewery. There’s always something brewing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {features.map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 flex-shrink-0 bg-[#A99867] p-2 flex items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.text}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className={`${openSansFont.className} font-semibold`}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#bca463] text-[#1a1a1a] font-semibold py-3 px-6  hover:bg-[#a8904d] transition">
              Host Your Event
            </button>
            <button className="border border-[#1a1a1a] py-3 px-6  font-semibold hover:bg-[#1a1a1a] hover:text-white transition">
              See What’s Happening
            </button>
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 opacity-20 w-64 hidden md:block">
        <img
          src="/barrel.png"
          alt="Decorative barrel sketch"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}
