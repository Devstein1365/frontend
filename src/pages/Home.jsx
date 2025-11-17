import React from "react";
import { Link } from "react-router-dom";
import Logo from "../components/ui/Logo";
import Hero from "../components/Hero";
import { Button } from "../components/ui";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#F4F8F7]">
      {/* Navbar */}
      <nav className="bg-white border-b border-[#D9E8E4] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <Logo />
            <span className="text-2xl font-bold text-[#163C30]">weaPath</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/auth">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Footer */}
      <footer className="bg-[#163C30] text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm opacity-80">
            © 2025 weaPath. The path to wealth starts here.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
