"use client";

import { Rye, Open_Sans } from "next/font/google";

const ryeFont = Rye({ subsets: ["latin"], weight: "400" });
const openSansFont = Open_Sans({ subsets: ["latin"], weight: "400" });

const CardSection = () => {
  return (
    <section className="py-12 px-4 pt-60 sm:px-6" style={{ backgroundColor: "#A99867" }}>
      <h2
        className={`text-2xl sm:text-3xl font-bold text-center mb-8 ${ryeFont.className}`}
        style={{ color: "#000" }}
      >
        What Makes Us Different
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-6 justify-center items-stretch">
        <div className="flex-1 flex flex-col items-center text-center shadow-md  overflow-hidden bg-white">
          <img
            src="/Card1.png"
            alt="Unique Brews"
            className="w-full h-56 sm:h-64 object-cover"
          />
          <div
            className={`p-5 sm:p-6 flex-1 flex flex-col justify-center ${openSansFont.className}`}
            style={{ color: "#000" }}
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Unique Brews</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Crafted with care and rooted in local flavor, our beers are
              approachable, high-quality, and always fresh. Whether you're
              into crisp lagers or bold IPAs, there's something on tap for
              everyone.
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center text-center shadow-md overflow-hidden bg-white">
          <img
            src="/Card2.jpg"
            alt="Cozy Environment"
            className="w-full h-56 sm:h-64 object-cover"
          />
          <div
            className={`p-5 sm:p-6 flex-1 flex flex-col justify-center ${openSansFont.className}`}
            style={{ color: "#000" }}
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Cozy Environment</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              From our lively bar and game room to the sunny outdoor patio,
              Rabbit’s Foot is built for comfort, connection, and good times.
              It’s your go-to neighborhood spot to relax, hang out, and feel
              right at home.
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center text-center shadow-md  overflow-hidden bg-white">
          <img
            src="/Card3.jpg"
            alt="Elevated Eats"
            className="w-full h-56 sm:h-64 object-cover"
          />
          <div
            className={`p-5 sm:p-6 flex-1 flex flex-col justify-center ${openSansFont.className}`}
            style={{ color: "#000" }}
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Elevated Eats</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Brought to you by one of the minds behind Lucky 13, our kitchen
              goes beyond just legendary burgers. Think hearty brunches,
              satisfying dinners, and exclusive eats crafted for special
              events—all made to pair perfectly with your pint.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardSection;
