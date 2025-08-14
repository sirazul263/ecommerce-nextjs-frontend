import { GiWorld } from "react-icons/gi";
import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import { RiKey2Fill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "./Navbar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { FiMenu } from "react-icons/fi";
import MobileSidebar from "./MobileSidebar";
import { useAuthStore } from "@/store/useAuthStore";
import ButtonWithUnderLine from "../Common/ButtonWithUnderLine";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  const router = useRouter();
  const userInfo = useAuthStore((state) => state.authUser);

  const items = [
    <>
      Get great devices up to 50% off{" "}
      <a href="shop.html" className="text-primary font-bold hover:underline">
        View details
      </a>
    </>,
    "Supper Value Deals - Save more with coupons",
    <>
      Trendy 25silver jewelry, save up 35% off today{" "}
      <a href="shop.html" className="text-primary hover:underline">
        Shop now
      </a>
    </>,
  ];

  //Shopping carts
  const carts = [
    {
      name: "Daisy Casual Bag",
      image: "../assets/img/shop/thumbnail-3.jpg",
      quantity: 1,
      price: 800,
    },
    {
      name: "Corduroy Shirts",
      image: "../assets/img/shop/thumbnail-2.jpg",
      quantity: 1,
      price: 3200,
    },
  ];
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const AnimatedButton = ({
    children,
    onClick,
    primary,
  }: {
    children: ReactNode;
    onClick?: () => void;
    primary?: boolean;
  }) => (
    <motion.button
      onClick={onClick}
      whileHover={{
        scale: 1.05,
        transition: { type: "spring", stiffness: 300, damping: 15 },
      }}
      whileTap={{ scale: 0.95 }}
      className={`btn px-4 py-2 rounded border ${
        primary
          ? "bg-primary border-primary text-white hover:bg-white hover:text-primary"
          : "text-primary border-primary hover:bg-primary hover:text-white"
      }`}
    >
      {children}
    </motion.button>
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 3000); // change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header>
        <div className="hidden lg:block bg-[#f4f4d8] py-2 text-sm border-b border-[#212529]">
          <div className="container mx-auto">
            <div className="flex flex-wrap items-center">
              {/* Left: Language Dropdown */}
              <div className="w-full lg:w-1/4">
                <div className="relative group">
                  <a
                    href="#"
                    className="flex items-center space-x-1 text-gray-700 hover:text-gray-900"
                  >
                    <GiWorld />
                    <span>English</span>
                    <i className="fi-rs-angle-small-down"></i>
                  </a>
                  <ul className="absolute left-0 mt-1 hidden bg-white shadow-lg border rounded group-hover:block z-50 w-32">
                    <li>
                      <a
                        href="#"
                        className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100"
                      >
                        <img
                          src="../assets/img/theme/flag-fr.png"
                          alt=""
                          className="w-4 h-4"
                        />
                        <span>Français</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100"
                      >
                        <img
                          src="../assets/img/theme/flag-dt.png"
                          alt=""
                          className="w-4 h-4"
                        />
                        <span>Deutsch</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center space-x-2 px-3 py-1 hover:bg-gray-100"
                      >
                        <img
                          src="../assets/img/theme/flag-ru.png"
                          alt=""
                          className="w-4 h-4"
                        />
                        <span>Pусский</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="w-full lg:w-1/2 text-center overflow-hidden h-6 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute left-0 right-0"
                  >
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>{items[index]}</li>
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
              {/* Right: Login / Signup */}
              {userInfo ? (
                <div className="w-full lg:w-1/4 text-right flex items-center justify-end">
                  <FaUserCircle size={18} />
                  <ButtonWithUnderLine
                    title={userInfo.firstName}
                    className={"btn ms-2  relative inline-block"}
                    url={"/profile"}
                  />
                </div>
              ) : (
                <div className="w-full lg:w-1/4 text-right ">
                  <div className="flex items-center gap-2 justify-end">
                    <RiKey2Fill />
                    <Link href="/login" className="hover:underline">
                      Log In
                    </Link>{" "}
                    /{" "}
                    <Link href="/register" className="hover:underline">
                      Sign Up
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2 md:pt-5">
          <div className="container">
            <div className="flex items-center justify-between">
              <div>
                <Link href="/">
                  <img
                    src="../assets/img/logo/logo.png"
                    alt="logo"
                    className="w-32 md:w-[220px]"
                  />
                </Link>
              </div>
              <div className="md:block hidden mr-50">
                <input
                  className="xl:w-[650px] text-[15px] h-[48px] text-[#1a1a1a] rounded-[26px] 
             px-[20px] pr-[50px] py-[3px] 
             border border-[#f5f5f5] bg-[#f5f5f5]"
                  type="text"
                  placeholder="Search for items..."
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex justify-end flex-shrink-0 items-center ">
                  <div className="flex items-center justify-center  py-3 ">
                    <Link
                      href="/shop-wishlist"
                      className="relative inline-block"
                    >
                      <img
                        className="svgInject w-full max-w-[25px] opacity-80"
                        alt="Wishlist"
                        src="../assets/img/theme/icons/icon-heart.svg"
                      />
                      <span className="absolute -right-[15px] -top-[5px] text-white h-[18px] w-[18px] rounded-full font-medium text-[11px] text-center leading-[18px] bg-primary">
                        4
                      </span>
                    </Link>

                    <div
                      className="relative inline-block group ps-7"
                      onMouseEnter={() => setIsOpen(true)}
                      onMouseLeave={() => setIsOpen(false)}
                    >
                      <Link href="/cart" className="relative inline-block z-1">
                        <img
                          className="w-full max-w-[25px] opacity-80"
                          alt="Cart"
                          src="../assets/img/theme/icons/icon-cart.svg"
                        />
                        <span className="absolute -right-[15px] -top-[5px] text-white h-[18px] w-[18px] rounded-full font-medium text-[11px] text-center leading-[18px] bg-primary">
                          2
                        </span>
                      </Link>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            key="cart-dropdown"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200
                absolute top-full  right-[-80px] transform translate-x-0 w-[320px] mt-1 bg-white shadow-lg rounded-md z-20 pointer-events-auto"
                            style={{ marginTop: "-2px" }}
                          >
                            <ul className="p-4">
                              {carts.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-center justify-between mb-5 text-sm"
                                >
                                  <div className="flex items-center">
                                    <div className="flex-none w-[80px] mr-5">
                                      <Link href="/product-details">
                                        <img
                                          alt={item.name}
                                          src="../assets/img/shop/thumbnail-3.jpg"
                                          className="rounded"
                                        />
                                      </Link>
                                    </div>
                                    <div>
                                      <h4 className="text-primary">
                                        <Link href="/product-details">
                                          {item.name}
                                        </Link>
                                      </h4>
                                      <h4>
                                        <span>
                                          {item.quantity} × ৳ {item.price}
                                        </span>
                                      </h4>
                                    </div>
                                  </div>
                                  <div className="cursor-pointer">
                                    <RxCross2 size={18} />
                                  </div>
                                </li>
                              ))}
                            </ul>

                            <div className="p-4 border-t">
                              <div className="flex justify-between mb-2 font-semibold">
                                <h4 className="text-gray-400">Total</h4>
                                <span className="text-primary">৳ 4000.00</span>
                              </div>
                              <div className="flex justify-between items-center text-sm gap-3 my-4">
                                <AnimatedButton
                                  onClick={() => router.push("/cart")}
                                  primary={false}
                                >
                                  View cart
                                </AnimatedButton>
                                <AnimatedButton
                                  onClick={() => router.push("/checkout")}
                                  primary={true}
                                >
                                  Checkout
                                </AnimatedButton>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="md:hidden ps-7">
                      <Sheet>
                        <SheetTrigger asChild>
                          <button className="text-3xl text-gray-700 hover:text-primary">
                            <FiMenu size={28} />
                          </button>
                        </SheetTrigger>

                        {/* Drawer Content */}
                        <SheetContent side="right" className="w-80">
                          <SheetHeader>
                            <SheetTitle>
                              <div>
                                <img
                                  src="../assets/img/logo/logo.png"
                                  alt="logo"
                                  className="w-32"
                                />
                              </div>
                            </SheetTitle>
                          </SheetHeader>
                          <MobileSidebar />
                        </SheetContent>
                      </Sheet>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <Navbar />
    </>
  );
};

export default Header;
