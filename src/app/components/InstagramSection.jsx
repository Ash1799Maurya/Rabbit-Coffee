"use client";

import { Rye } from "next/font/google";

const ryeFont = Rye({ subsets: ["latin"], weight: "400" });

export default function InstagramSection() {
  const images = [
    "/Insta1.jpg",
    "/Insta2.jpg",
    "/Insta3.jpg",
    "/Insta4.jpg",
  ];

  return (
    <section className="py-16 px-6 md:px-16" style={{ backgroundColor: "#A99867" }}>
      <h2
        className={`text-3xl md:text-4xl font-bold mb-8 text-center text-white ${ryeFont.className}`}
      >
        Follow Us on Instagram
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, i) => (
          <div
            key={i}
            className="w-full h-48 md:h-48 bg-gray-200 overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={src}
              alt={`Instagram ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
