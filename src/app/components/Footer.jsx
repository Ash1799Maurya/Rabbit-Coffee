"use client";

import { Facebook, Instagram, Music, MapPin, Phone, Clock } from "lucide-react";
import { Rye } from "next/font/google";

const ryeFont = Rye({ subsets: ["latin"], weight: "400" });

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#585858] pt-16 pb-10 px-6 md:px-16 border-t border-[#3a3a3a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className={`${ryeFont.className} text-lg mb-4 uppercase text-white`}>About Rabbit</h3>
          <p className="text-sm leading-relaxed mb-6">
            Founded by three friends, Rabbit's Foot Brewing is where craft beer and community meet.
            <br />
            Come visit us in Salt Lake City—let’s brew some memories together!
          </p>

          <div className="flex gap-3">
            <a href="#" className="bg-[#bca463] p-2 hover:bg-[#a8904d] transition">
              <Facebook size={18} color="#1a1a1a" />
            </a>
            <a href="#" className="bg-[#bca463] p-2 hover:bg-[#a8904d] transition">
              <Instagram size={18} color="#1a1a1a" />
            </a>
            <a href="#" className="bg-[#bca463] p-2 hover:bg-[#a8904d] transition">
              <Music size={18} color="#1a1a1a" />
            </a>
          </div>
        </div>

        <div>
          <h3 className={`${ryeFont.className} text-lg mb-4 uppercase text-white`}>Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#bca463] transition">Home</a></li>
            <li><a href="#" className="hover:text-[#bca463] transition">Brewery</a></li>
            <li><a href="#" className="hover:text-[#bca463] transition">Events</a></li>
            <li><a href="#" className="hover:text-[#bca463] transition">Brunch Menu</a></li>
            <li><a href="#" className="hover:text-[#bca463] transition">Lunch & Dinner Menu</a></li>
            <li><a href="#" className="hover:text-[#bca463] transition">Special Events Menu</a></li>
            <li><a href="#" className="hover:text-[#bca463] transition">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h3 className={`${ryeFont.className} text-lg mb-4 uppercase text-white`}>Contact Us</h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="bg-[#bca463] w-8 h-8 flex items-center justify-center text-[#1a1a1a]">
                <MapPin size={16} />
              </div>
              <p>
                3318 S Decker Lake Drive <br />
                West Valley City, UT 84119
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#bca463] w-8 h-8 flex items-center justify-center text-[#1a1a1a]">
                <Phone size={16} />
              </div>
              <p>(801) 972-7001</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#bca463] w-8 h-8 flex items-center justify-center text-[#1a1a1a]">
                <Clock size={16} />
              </div>
              <p>Open Daily 10am–1am</p>
            </div>
          </div>
        </div>

        <div className="w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.882060973417!2d-111.95679902334952!3d40.6992579713956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87528b7f3b8f6875%3A0xf13b13efebc9e18a!2s3318%20S%20Decker%20Lake%20Dr%2C%20West%20Valley%20City%2C%20UT%2084119!5e0!3m2!1sen!2sus!4v1699132194563!5m2!1sen!2sus"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm mb-2 text-white">
          Must be 21+ to enter. Sorry, no kids allowed.
        </p>
        <div className="max-w-7xl mx-auto mt-5 border-t border-[#3a3a3a] pt-6 "></div>
        <h2
          className={`${ryeFont.className} text-[#585858] text-6xl leading-[100px] uppercase mt-2 mb-1 font-normal`}
          style={{ fontWeight: 400 }}
        >
          Rabbit’s Foot Brewing
        </h2>

        <div className="max-w-7xl mx-auto mt-10 border-t border-[#3a3a3a] pt-6 "></div>

        <div className="flex flex-col md:flex-row justify-between text-xs ">
          <p className="text-white">© Copyright 2025 All Rights Reserved</p>
          <p className="text-white"> 
            Designed & Developed by{" "}
            <span className="text-[#bca463] font-semibold">Vibe Media</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
