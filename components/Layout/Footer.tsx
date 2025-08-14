import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ReactNode } from "react";

const Footer = () => {
  const AnimatedButton = ({
    children,
    primary,
    href,
  }: {
    children: ReactNode;
    primary?: boolean;
    href: string;
  }) => (
    <motion.a
      whileHover={{
        y: -5, // Move up by 10px
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      whileTap={{ scale: 0.95 }}
      className={`rounded border-2 hover:opacity-80  ${
        primary ? "border-red-500" : "hover:border-red-500 "
      }`}
      href={href}
    >
      {children}
    </motion.a>
  );

  return (
    <footer>
      <section className="bg-[#f4f4d8] p-4 md:p-8">
        <div className="container mx-auto">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-7/12 mb-6 lg:mb-0">
              <div className="flex flex-wrap items-center">
                <div className="flex items-center space-x-3 w-full lg:w-auto">
                  <img
                    className="w-10 h-10"
                    src="../assets/img/theme/icons/icon-email.svg"
                    alt="email icon"
                  />
                  <h4 className="text-xl font-semibold m-0">
                    Sign up to Newsletter
                  </h4>
                </div>
                <div className="w-full lg:ml-4 lg:w-auto mt-4 lg:mt-0">
                  <p className="font-medium text-sm">
                    ...and receive{" "}
                    <strong>$25 coupon for first shopping.</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-5/12">
              {/* Subscribe Form */}
              <form className="flex" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  className="flex-grow px-3 py-[15px] text-sm rounded-l bg-white text-gray-900 focus:outline-none"
                  placeholder="Enter your email"
                />
                <button
                  type="submit"
                  className="btn px-4 py-2 bg-gray-800 text-white rounded-r hover:bg-primary"
                >
                  Subscribe
                </button>
              </form>
              {/* End Subscribe Form */}
            </div>
          </div>
        </div>
      </section>
      <section className="py-8">
        <div className="container mx-auto pt-4 pb-5">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full md:w-1/2 lg:w-1/3 px-4 mb-8 md:mb-0">
              <div className="mb-6">
                <Link href="/" className="inline-block mb-4">
                  <img
                    src="../assets/img/logo/logo.png"
                    alt="logo"
                    className="w-[220px] min-w-[120px]"
                  />
                </Link>
                <h5 className="text-gray-400 text-sm font-semibold mb-3">
                  Contact
                </h5>
                <p className="mb-1 text-[#465b52]">
                  <span className="font-[600]">Address: </span>562 Wellington
                  Road
                </p>
                <p className="mb-1 text-[#465b52]">
                  <span className="font-[600]">Phone: </span>+1 0000-000-000
                </p>
                <p className="mb-3 text-[#465b52]">
                  <span className="font-[600]">Email: </span>
                  contact@surfsidemedia.in
                </p>
                <h5 className="text-gray-400 font-semibold text-sm mb-3">
                  Follow Us
                </h5>
                <div className="flex space-x-4 ">
                  <Link href="#" aria-label="Facebook">
                    <FaFacebookF className="mt-1" size={18} />
                  </Link>
                  <Link href="#" aria-label="Twitter">
                    <FaXTwitter className="mt-1" size={18} />
                  </Link>
                  <Link href="#" aria-label="Instagram">
                    <FaInstagram className="mt-1" size={18} />
                  </Link>
                  <Link href="#" aria-label="Pinterest">
                    <FaPinterestP className="mt-1" size={18} />
                  </Link>
                  <Link href="#" aria-label="YouTube">
                    <FaYoutube className="mt-1" size={18} />
                  </Link>
                </div>
              </div>
            </div>

            <div className=" w-1/2 md:w-1/4 lg:w-1/6 px-4 mb-8 md:mb-0">
              <h5 className="font-semibold mb-4">About</h5>
              <ul className="space-y-2 text-medium">
                <li>
                  <Link href="/about-us" className="hover:text-primary">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Delivery Information
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="w-1/2 md:w-1/4 lg:w-1/6 px-4 mb-8 md:mb-0">
              <h5 className="font-semibold mb-4">My Account</h5>
              <ul className="space-y-2">
                <li>
                  <Link href="my-account.html" className="hover:text-primary">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    View Cart
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    My Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Track My Order
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Order
                  </Link>
                </li>
              </ul>
            </div>

            <div className="w-full lg:w-1/3 px-4">
              <h5 className="font-semibold mb-4">Install App</h5>
              <div className="flex flex-wrap items-center space-x-4">
                <div className="w-2/3 lg:w-full">
                  <p className="mb-4 text-gray-500">
                    From App Store or Google Play
                  </p>
                  <div className="flex space-x-4">
                    <AnimatedButton href="" primary={true}>
                      <img
                        src="../assets/img/theme/app-store.jpg"
                        alt="App Store"
                        className="max-w-full h-auto"
                      />
                    </AnimatedButton>
                    <AnimatedButton href="" primary={false}>
                      <img
                        src="../assets/img/theme/google-play.jpg"
                        alt="Google Play"
                        className="max-w-full h-auto"
                      />
                    </AnimatedButton>
                  </div>
                </div>
                <div className="w-1/3 lg:w-full mt-4">
                  <p className="mb-5 text-gray-500">Secured Payment Gateways</p>
                  <img
                    src="../assets/img/theme/payment-method.png"
                    alt="Payment Methods"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto pb-5 mob-center">
        <div className="flex flex-wrap items-center">
          <div className="w-full mb-5">
            <div className="border-t border-gray-700"></div>
          </div>
          <div className="w-full lg:w-1/2">
            <p className="text-sm  mb-0 text-center lg:text-left">
              <Link href="/privacy-policy" className=" text-primary">
                Privacy Policy
              </Link>{" "}
              |{" "}
              <Link href="/terms-conditions" className="text-primary">
                Terms & Conditions
              </Link>
            </p>
          </div>
          <div className="w-full lg:w-1/2">
            <p className="text-sm text-gray-500 mb-0 text-center lg:text-right">
              &copy; <strong className="text-primary">E-commerce</strong> All
              rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
