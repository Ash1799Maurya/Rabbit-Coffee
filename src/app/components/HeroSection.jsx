"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Rye } from "next/font/google";

const ryeFont = Rye({ subsets: ["latin"], weight: "400", variable: "--font-rye" });

export default function HeroSection() {
  return (
    <div className={`min-h-screen flex flex-col bg-[#e0d19c] text-white brush-paint-hero ${ryeFont.className}`}>
      <div
        className="relative flex-1 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/Banner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <button className="absolute left-6 bg-black/50 p-2 rounded">
          <ChevronLeft />
        </button>
        <button className="absolute right-6 bg-black/50 p-2 rounded">
          <ChevronRight />
        </button>

        <h1 className="relative z-10 text-4xl md:text-6xl text-center uppercase tracking-wider px-4">
          <span className="block">Crafted with Soul,</span>
          <span className="block mt-2">Served with Joy.</span>
        </h1>

      </div>
    </div>
  );
}
