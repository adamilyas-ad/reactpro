"use client";

import { useState } from "react";

function Card({ frontTitle, frontText, backTitle, backText }: { 
  frontTitle: string; 
  frontText: string; 
  backTitle: string; 
  backText: string 
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative w-full h-96 cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className="shadow-2xl rounded-xl relative w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(-180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front Face */}
        <div
          className="absolute w-full h-full bg-white border border-neutral-200 rounded-xl p-6 flex flex-col items-center justify-center text-black"
          style={{ backfaceVisibility: "hidden" }}
        >
          <h2 className="text-xl font-bold">{frontTitle}</h2>
          <p className="text-sm text-neutral-600 mt-2">{frontText}</p>
        </div>

        {/* Back Face */}
        <div
          className="absolute w-full h-full bg-blue-600 border border-blue-500 rounded-xl p-6 flex flex-col items-center justify-center text-white"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <h2 className="text-xl font-bold">{backTitle}</h2>
          <p className="text-sm text-blue-100 mt-2">{backText}</p>
        </div>
      </div>
    </div>
  );
}

export default function FlipCard() {
  return (
    <main className="bg-white min-h-screen bg-black p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white text-center mb-10">
          My Projects
        </h1>

        {/* Responsive Grid: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Edit text between quotes to change card content */}
          <Card 
            frontTitle="Project One" 
            frontText="Click to see details" 
            backTitle="Details" 
            backText="Card one." 
          />

          <Card 
            frontTitle="Project Two" 
            frontText="Click to see details" 
            backTitle="Details" 
            backText="Card two." 
          />

          <Card 
            frontTitle="Project Three" 
            frontText="Click to see details" 
            backTitle="Details" 
            backText="Card three." 
          />

          <Card 
            frontTitle="Project Four" 
            frontText="Click to see details" 
            backTitle="Details" 
            backText="Card four." 
          />

        </div>
      </div>
    </main>
  );
}