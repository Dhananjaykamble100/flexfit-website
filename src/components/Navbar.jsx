import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white fixed w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-500">
          FLEXFIT
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-blue-500">Home</a>
          <a href="#services" className="hover:text-blue-500">Services</a>
          <a href="#membership" className="hover:text-blue-500">Membership</a>
          <a href="#gallery" className="hover:text-blue-500">Gallery</a>
          <a href="#ladies" className="hover:text-blue-500">Ladies</a>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
        </div>

        {/* Owner Login */}
       <div className="hidden md:block">
  <a
    href="http://localhost:3000"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Owner Login
  </a>
</div>


        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 px-6 pb-4 space-y-4">
          <a href="#home" className="block hover:text-blue-500" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#services" className="block hover:text-blue-500" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#membership" className="block hover:text-blue-500" onClick={() => setIsOpen(false)}>Membership</a>
          <a href="#gallery" className="block hover:text-blue-500" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="#ladies" className="block hover:text-blue-500" onClick={() => setIsOpen(false)}>Ladies</a>
          <a href="#contact" className="block hover:text-blue-500" onClick={() => setIsOpen(false)}>Contact</a>

        <a
  href="http://localhost:3000"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
>
  Owner Login
</a>


        </div>
      )}
    </nav>
  );
}

export default Navbar;
