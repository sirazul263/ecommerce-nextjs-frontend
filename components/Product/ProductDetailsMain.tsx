import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import Rating from "../Common/Rating";
import { TbCrown } from "react-icons/tb";
import { SlRefresh } from "react-icons/sl";
import { PiCreditCardThin } from "react-icons/pi";
import { cn } from "@/lib/utils";
import Link from "next/link";
import ButtonWithUnderLine from "../Common/ButtonWithUnderLine";
import { Button } from "../ui/button";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const ProductDetailsMain = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const mainImages = [
    "product-16-2.jpg",
    "product-16-1.jpg",
    "product-16-3.jpg",
    "product-16-4.jpg",
    "product-16-5.jpg",
    "product-16-6.jpg",
    "product-16-7.jpg",
  ];

  const thumbs = [
    "thumbnail-3.jpg",
    "thumbnail-4.jpg",
    "thumbnail-5.jpg",
    "thumbnail-6.jpg",
    "thumbnail-7.jpg",
    "thumbnail-8.jpg",
    "thumbnail-9.jpg",
  ];
  const colors = {
    red: "border-red-500 bg-red-500",
    yellow: "border-yellow-500 bg-yellow-500",
    white: "border-gray-300 bg-white",
    orange: "border-orange-500 bg-orange-500",
    cyan: "border-cyan-500 bg-cyan-500",
    green: "border-green-500 bg-green-500",
    purple: "border-purple-500 bg-purple-500",
  };

  const [items, setItems] = useState(1);
  const [size, setSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("");

  return (
    <div className="flex flex-wrap mb-12">
      {/* Left column: Product Gallery */}
      <div className="w-full md:w-1/2 px-3">
        <div className="relative">
          {/* Main Swiper */}
          <Swiper
            modules={[Navigation, Thumbs]}
            navigation
            thumbs={{ swiper: thumbsSwiper }}
            className="rounded-lg overflow-hidden"
          >
            {mainImages.map((img, idx) => (
              <SwiperSlide key={idx}>
                <img
                  src={`assets/img/shop/${img}`}
                  alt={`Product ${idx + 1}`}
                  className="w-full h-auto"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Thumbnail Swiper */}
          <Swiper
            modules={[Thumbs]}
            onSwiper={setThumbsSwiper}
            spaceBetween={10}
            slidesPerView={4}
            watchSlidesProgress
            className="mt-4"
          >
            {thumbs.map((thumb, idx) => (
              <SwiperSlide
                key={idx}
                className="cursor-pointer border rounded overflow-hidden"
              >
                <img
                  src={`assets/img/shop/${thumb}`}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex items-center space-x-2 my-10 text-sm font-semibold text-gray-600">
            <p className="text-gray-400">Share this :</p>
            <Link href="#" aria-label="Facebook">
              <FaFacebookF size={16} />
            </Link>
            <Link href="#" aria-label="Twitter">
              <FaXTwitter size={16} />
            </Link>
            <Link href="#" aria-label="Instagram">
              <FaInstagram size={16} />
            </Link>
            <Link href="#" aria-label="Pinterest">
              <FaPinterestP size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Right column: Product Details */}
      <div className="w-full md:w-1/2 px-3 mt-6 md:mt-0">
        <h2 className="text-3xl font-semibold">
          Colorful Pattern Shirts HD450
        </h2>

        {/* Brand + Rating */}
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm">
            Brands :{" "}
            <a href="/shop" className="text-primary hover:underline">
              Bootstrap
            </a>
          </span>
          <div className="flex items-center text-sm">
            <Rating rating={4.5} />
            <span className="ml-2 text-sm text-gray-500 mt-1">
              (25 reviews)
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center mt-4">
          <span className="text-orange-600 text-3xl font-bold"> ৳ 120.00</span>
          <span className="ml-4 line-through text-gray-500"> ৳ 200.00</span>
          <span className="ml-4 text-green-600 font-medium">25% Off</span>
        </div>

        <hr className="my-4" />

        {/* Description */}
        <p className="mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam rem
          officia, corrupti reiciendis minima nisi modi, quasi, odio minus
          dolore impedit fuga eum eligendi? Officia doloremque facere quia.
          Voluptatum, accusantium!
        </p>

        {/* Features */}
        <ul className="text-[13px] text-gray-600 mb-6 space-y-3">
          <li className="flex items-center">
            <TbCrown size={18} className="me-1" /> 1 Year AL Jazeera Brand
            Warranty
          </li>
          <li className="flex items-center">
            <SlRefresh size={14} className="me-2" /> 30 Day Return Policy
          </li>
          <li className="flex items-center">
            {" "}
            <PiCreditCardThin size={16} className="me-1" /> Cash on Delivery
            available
          </li>
        </ul>

        {/* Color Selector */}
        <div className="mb-5 flex items-center">
          <span className="mr-3 text-gray-600 font-medium text-md">Color</span>
          <div className="flex space-x-2">
            {Object.entries(colors).map(([color, classes], idx) => (
              <button
                key={idx}
                className={cn(
                  "relative btn w-6 h-6 rounded-full border flex items-center justify-center", // relative so we can position the dot
                  classes
                )}
                onClick={() => setSelectedColor(color)}
              >
                {selectedColor === color && (
                  <span className="absolute -top-[3px] -right-[3px] w-[10px] h-[10px] rounded-full bg-green-500 border border-white"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Size Selector */}
        <div className="mb-6 flex items-center">
          <span className="mr-3 text-gray-600 font-medium">Size</span>
          <div className="flex space-x-3">
            {["S", "M", "L", "XL", "XXL"].map((item, idx) => (
              <button
                key={idx}
                className={cn(
                  "btn px-3 py-[6px] border text-sm transition rounded hover:bg-primary hover:text-white",
                  size === item && "text-white bg-primary"
                )}
                onClick={() => setSize(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity + Actions */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center border rounded px-2 py-1">
            <button
              className="btn px-2 py-1"
              disabled={items <= 1}
              onClick={() => setItems((prev) => prev - 1)}
            >
              -
            </button>
            <span className="px-3">{items}</span>
            <button
              className="btn px-2 py-1"
              onClick={() => setItems((prev) => prev + 1)}
            >
              +
            </button>
          </div>
          <Button className="  px-8 py-2 rounded">Add to cart</Button>

          <a
            href="wishlist.php"
            className="p-2 border rounded hover:bg-gray-100"
          >
            <i className="fi-rs-heart"></i>
          </a>
          <a
            href="compare.php"
            className="p-2 border rounded hover:bg-gray-100"
          >
            <i className="fi-rs-shuffle"></i>
          </a>
        </div>
        <hr className="mb-6 mt-10" />
        {/* Meta */}
        <ul className="text-sm text-gray-500 mt-6 space-y-1">
          <li>
            SKU :{" "}
            <Link href="" className="text-primary">
              <ButtonWithUnderLine
                title={"FWM15VKT"}
                className={"btn relative inline-block"}
                url={"/"}
              />
            </Link>
          </li>
          <li>
            Tags :{" "}
            <Link href="#" className="text-primary">
              <ButtonWithUnderLine
                title={"Cloth"}
                className={"btn relative inline-block"}
                url={"/"}
              />
            </Link>
            ,{" "}
            <Link href="#" className="text-primary hover:underline">
              <ButtonWithUnderLine
                title={"Women"}
                className={"btn relative inline-block"}
                url={"/"}
              />
            </Link>
            ,{" "}
            <Link href="#" className="text-primary hover:underline">
              <ButtonWithUnderLine
                title={"Dress"}
                className={"btn relative inline-block"}
                url={"/"}
              />
            </Link>
          </li>
          <li>
            Availability:
            <span className="text-green-600 ml-1">8 Items In Stock</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProductDetailsMain;
