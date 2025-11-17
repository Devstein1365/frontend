import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui";

const Hero = () => {
  return (
    <section className="min-h-screen bg-linear-to-br from-[#F2FBF9] to-[#F4F8F7] flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero Content */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-[#163C30] mb-4">
            The Path to <span className="text-[#1E9F7C]">Wealth</span>
          </h1>
          <p className="text-xl text-[#6A6A6A] mb-2">
            Track every naira. Build your future.
          </p>
          <p className="text-lg text-[#6A6A6A] max-w-2xl mx-auto">
            weaPath helps you gain full control of your finances by tracking
            income, expenses, transfers, and more. Every naira must have a name.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link to="/auth">
            <Button className="px-8 py-3 text-lg">Get Started Free</Button>
          </Link>
          <Link to="/dashboard">
            <Button
              variant="ghost"
              className="px-8 py-3 text-lg border border-[#D9E8E4]"
            >
              View Demo
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-[#D9E8E4]">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="text-lg font-semibold text-[#163C30] mb-2">
              Track Everything
            </h3>
            <p className="text-sm text-[#6A6A6A]">
              Income, expenses, transfers, gifts, and bank charges all in one
              place.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-[#D9E8E4]">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-lg font-semibold text-[#163C30] mb-2">
              Visual Insights
            </h3>
            <p className="text-sm text-[#6A6A6A]">
              Beautiful charts and analytics to understand your spending
              patterns.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-[#D9E8E4]">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-lg font-semibold text-[#163C30] mb-2">
              Set Goals
            </h3>
            <p className="text-sm text-[#6A6A6A]">
              Create financial goals and track your progress toward wealth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
