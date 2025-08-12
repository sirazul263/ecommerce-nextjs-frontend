import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { useRef } from "react";
import {
  MdArrowRightAlt,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
} from "react-icons/md";
import Link from "next/link";
import { motion } from "framer-motion";

const PopularCategories = () => {
  const categories = [
    {
      name: "T-Shirt",
      image: "category-thumb-1.jpg",
    },
    {
      name: "Bags",
      image: "category-thumb-2.jpg",
    },
    {
      name: "Sandal",
      image: "category-thumb-3.jpg",
    },
    {
      name: "Scarf Cap",
      image: "category-thumb-4.jpg",
    },
    {
      name: "Shoes",
      image: "category-thumb-5.jpg",
    },
    {
      name: "Pillowcase",
      image: "category-thumb-6.jpg",
    },
    {
      name: "Jumpsuits",
      image: "category-thumb-7.jpg",
    },
    {
      name: "Hats",
      image: "category-thumb-8.jpg",
    },
  ];

  const banners = [
    {
      title: "Smart Offer",
      description: "Save 20% on-Woman Bag",
      image: "assets/img/banner/banner-1.png",
      bg: "",
    },
    {
      title: "Sale off",
      description: "Great Summer-Collection",
      image: "assets/img/banner/banner-2.png",
      bg: "",
    },
    {
      title: "New Arrivals",
      description: "Shop Today’s-Deals & Offers",
      image: "assets/img/banner/banner-3.png",
      bg: "",
    },
  ];

  // Refs for custom navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  return (
    <section className="pb-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-semibold">
            <span className="text-primary">Popular</span> Categories
          </h3>
          <div className="flex space-x-4">
            <button
              ref={prevRef}
              className="cursor-pointer bg-[#e8f6ea] w-[32px] h-[32px] rounded-full border border-[#cce7d0] flex items-center justify-center text-primary text-sm z-[100] transition-all duration-200 ease-out hover:bg-primary hover:text-white"
            >
              <MdKeyboardArrowLeft size={18} />
            </button>
            <button
              ref={nextRef}
              className="cursor-pointer bg-[#e8f6ea] w-[32px] h-[32px] rounded-full border border-[#cce7d0] flex items-center justify-center  text-primary text-sm z-[100] transition-all duration-200 ease-out hover:bg-primary hover:text-white"
            >
              <MdKeyboardArrowRight size={18} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          onInit={(swiper) => {
            // Make sure navigation is an object
            if (
              typeof swiper.params.navigation === "boolean" &&
              swiper.params.navigation
            ) {
              swiper.params.navigation = {};
            }

            if (
              swiper.params.navigation &&
              typeof swiper.params.navigation === "object"
            ) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 6,
              spaceBetween: 40,
            },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="mySwiper"
        >
          {categories.map((category, idx) => (
            <SwiperSlide key={idx}>
              <div className="w-[180px] p-2 bg-white text-center border border-[#cce7d0] rounded-2xl mx-4">
                <figure className=" img-hover-scale overflow-hidden">
                  <Link href="/shop">
                    <img
                      className="hover:grayscale rounded-2xl transition h-40 duration-300 ease-in-out"
                      src={`assets/img/shop/${category.image}`}
                      alt={`category-${idx + 1}`}
                    />
                  </Link>
                </figure>
                <h5 className="pt-3 pb-2 text-sm font-medium text-gray-600">
                  <Link href="shop.html">Bags</Link>
                </h5>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="my-15">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap ">
            {banners.map((banner, i) => (
              <div
                className="w-full md:w-1/2 lg:w-1/3 px-4 mb-6 md:mb-0"
                key={i}
              >
                <div className="relative overflow-hidden rounded shadow-lg">
                  <img
                    src={banner.image}
                    alt=""
                    className="w-full object-cover"
                  />
                  <div className="absolute top-1/2 left-6 transform -translate-y-1/2">
                    <span className="block text-sm text-gray-400  tracking-wide mb-1 mt-5">
                      {banner.title}
                    </span>
                    <motion.h4
                      className="text-xl font-semibold mb-3 leading-tight"
                      whileHover="hover"
                      variants={{
                        initial: { x: 0 },
                        hover: { x: 5 },
                      }}
                    >
                      {banner.description.split("-")[0]} <br />{" "}
                      {banner.description.split("-")[1]}
                    </motion.h4>
                    <h4 className="text-xl font-semibold mb-3 leading-tight"></h4>
                    <div className="pb-5">
                      <motion.button
                        type="button"
                        className="btn bg-transparent flex items-center font-semibold text-primary text-sm"
                        initial="initial"
                        whileHover="hover"
                      >
                        Shop Now{" "}
                        <motion.span
                          className="ms-1"
                          variants={{
                            initial: { x: 0 },
                            hover: { x: 5 },
                          }}
                        >
                          <MdArrowRightAlt size={20} />
                        </motion.span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default PopularCategories;
