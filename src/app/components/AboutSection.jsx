"use client";

import React from "react";
import { Rye, Open_Sans } from "next/font/google";

const ryeFont = Rye({ subsets: ["latin"], weight: "400" });
const openSansFont = Open_Sans({ subsets: ["latin"], weight: "400" });

const AboutUs = () => {
  return (
    <section
      className="py-16 px-6 md:px-20 bg-[#ECE5D7] brush-paint-about"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="md:w-1/2">
          <h2
            className={`text-3xl font-bold mb-4  inline-block ${ryeFont.className}`}
            style={{ color: "#000" }}
          >
            ABOUT US
          </h2>
          <p className={`${openSansFont.className} text-gray-700 mb-4`}>
            Rabbit’s Foot Brewing is built on a simple idea: great beer, great
            food, and genuine community. Rooted in Utah pride, we celebrate
            local culture through warm hospitality, thoughtful connections, and
            a welcoming space for all.
          </p>
          <p className={`${openSansFont.className} text-gray-700 mb-4`}>
            Our mission is to craft approachable, high-quality beers and pair
            them with exceptional food and friendly, attentive service. We
            strive to reflect the spirit and diversity of our community—creating
            a place where neighbors gather, stories are shared, and everyone
            feels at home.
          </p>
          <p className={`${openSansFont.className} text-gray-700`}>
            We proudly collaborate with local makers and vendors to highlight
            the best of what our region has to offer. At Rabbit’s Foot, we’re
            not just brewing beer—we’re brewing connection, creativity, and
            community pride.
          </p>
        </div>

        <div className="md:w-1/2">
          <img
            src="/About.jpg"
            alt="Rabbit's Foot Brewing"
            className="w-full h-auto object-cover  shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
