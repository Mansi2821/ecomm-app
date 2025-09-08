import React from "react";
import { Link } from "react-router-dom";
import bannerImage from "../assets/banner.jpg"; // Replace with your banner image path

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-r from-blue-100 to-purple-200">
      {/* Banner */}
      <div className="absolute inset-0">
        <img
          src={bannerImage}
          alt="ShopEasy Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div> {/* Overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 md:mb-6">
          Welcome to <span className="text-yellow-300">ShopEasy</span>
        </h1>
        <p className="text-lg md:text-xl text-white mb-6 md:mb-8">
          Discover amazing deals on electronics, fashion, and more. Shop with ease and enjoy a seamless experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/items"
            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-yellow-500 transition"
          >
            Shop Now
          </Link>
          <Link
            to="/signup"
            className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-gray-100 transition"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
