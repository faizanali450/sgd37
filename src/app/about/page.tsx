"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 border border-cyan-500 rounded-2xl shadow-lg p-6 max-w-3xl">
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
          alt="AI About"
          width={900}
          height={500}
          className="rounded-xl mb-6"
        />
        <h1 className="text-4xl font-extrabold text-cyan-400 mb-4">
          About Artificial Intelligence
        </h1>
        <p className="text-lg text-gray-300">
          AI is transforming industries with automation, machine learning, and deep learning.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
