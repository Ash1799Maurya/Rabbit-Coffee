"use client";

import { Rye, Open_Sans } from "next/font/google";


const ryeFont = Rye({ subsets: ["latin"], weight: "400" });
const openSansFont = Open_Sans({ subsets: ["latin"], weight: "400" });

export default function MenuSection() {
  return (
    <section className="relative py-16 overflow-hidden" style={{ backgroundColor: "#292929" }}>
      <div className="absolute -left-32 bottom-0 w-[500px] h-[200px] bg-[#c2a15a] rotate-[40deg] origin-bottom-left -z-10"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2
          className={`text-3xl md:text-4xl font-bold mb-2 tracking-wide uppercase ${ryeFont.className}`}
          style={{ color: "#ffffff" }}
        >
          Get a Taste of What We’re Serving
        </h2>
        <p className={`${openSansFont.className} text-gray-300 mb-12 max-w-2xl mx-auto`}>
          From bold brews and crave-worthy burgers to fresh brunch plates and seasonal specials,
          there’s always something new to try at Rabbit’s Foot.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#111]  overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col">
            <img
              src="/Menu1.jpg"
              alt="Brunch Menu"
              className="w-full h-80 object-cover" 
            />
            <div className={`p-6 flex justify-between items-center border-t border-gray-700 ${openSansFont.className}`}>
              <span className="text-lg font-semibold text-white">Brunch Menu</span>
              <span className="text-xl text-white">→</span>
            </div>
          </div>

          <div className="bg-[#111]  overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col">
            <img
              src="/Menu2.jpg"
              alt="Lunch and Dinner Menu"
              className="w-full h-80 object-cover"
            />
            <div className={`p-6 flex justify-between items-center border-t border-gray-700 ${openSansFont.className}`}>
              <span className="text-lg font-semibold text-white">Lunch & Dinner Menu</span>
              <span className="text-xl text-white">→</span>
            </div>
          </div>

          <div className="bg-[#111] overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col">
            <img
              src="/Menu3.jpg"
              alt="Special Event Menu"
              className="w-full h-80 object-cover"
            />
            <div className={`p-6 flex justify-between items-center border-t border-gray-700 ${openSansFont.className}`}>
              <span className="text-lg font-semibold text-white">Special Event Menu</span>
              <span className="text-xl text-white">→</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
