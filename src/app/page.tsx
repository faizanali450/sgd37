"use client";
import Image from "next/image";
import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 border border-cyan-500 rounded-2xl shadow-lg p-6 max-w-3xl">
        <img
          src="insta.jpg"
          alt="AI Home"
          width={900}
          height={700}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-extrabold text-cyan-400 mb-4">
          Welcome to AI World
        </h1>
        <p className="text-lg text-gray-300">
          Discover the future of Artificial Intelligence and smart technology.
        </p>
      </div>
    </main>
  );
};

export default HomePage;
