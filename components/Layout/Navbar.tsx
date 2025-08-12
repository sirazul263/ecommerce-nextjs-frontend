import { useEffect, useState } from "react";
import { AiOutlineAppstore } from "react-icons/ai";
import { GiSmartphone } from "react-icons/gi";
const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`bg-white sticky top-0 z-10 py-5 transition-all duration-300 ${
        isSticky ? "border-b-2 border-primary" : "border-b border-gray-200"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center relative">
          {/* Navigation (desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Browse Categories */}
            <div className="relative">
              <a
                href="#"
                className="flex items-center gap-2 font-medium hover:text-primary"
              >
                <AiOutlineAppstore size={24} className="text-gray-600" />{" "}
                <span className="text-primary">Browse Categories</span>
              </a>
            </div>

            {/* Main Menu */}
            <nav>
              <ul className="flex items-center gap-8">
                <li>
                  <a href="index.html" className="text-primary font-medium">
                    Home
                  </a>
                </li>
                <li>
                  <a href="about.html" className="hover:text-primary">
                    About
                  </a>
                </li>
                <li>
                  <a href="shop.html" className="hover:text-primary">
                    Shop
                  </a>
                </li>
                <li>
                  <a href="blog.html" className="hover:text-primary">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="contact.html" className="hover:text-primary">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Hotline (desktop) */}
          <div className="hidden lg:block text-gray-600 font-semibold">
            <p className="flex  items-center">
              <GiSmartphone size={20} />
              <span className="ml-1">Toll Free</span>{" "}
              <span className="text-primary">(+1) 0000-000-000</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
