import { useState } from "react";
import { Hospital, Menu, X, PhoneCall } from "lucide-react";
import logo from "../logo.png";

const navlist = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#service", label: "Service" },
  { href: "#skill", label: "Skill" }, 
  { href: "#contact", label: "Contact" },
];

const Header = ({ setShowForm }) => {   
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="scroll-mt-20 bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">

        <div className="flex items-center space-x-2">
          <img src={logo} alt="logo" className="w-8 h-8" />
          <span className="text-xl font-bold text-black-00">Rex Interretialis</span>
        </div>

        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          {navlist.map((link) => (
            <a
              href={link.href}
              key={link.href}
              className="hover:text-sky-600 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-2">
          <PhoneCall className="text-sky-600" />

          <button
            onClick={() => setShowForm(true)}
            className="bg-sky-600 text-white px-4 py-2 rounded-xl hover:bg-sky-700 transition text-sm"
          >
            Get Started
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="text-gray-700" />
            ) : (
              <Menu className="text-gray-700" />
            )}
          </button>
        </div>

      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md px-4 py-4 space-y-3 text-gray-700 font-medium">
          {navlist.map((link) => (
            <a
              href={link.href}
              key={link.href}
              className="block hover:text-sky-600 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

    </header>
  );
};

export default Header;
