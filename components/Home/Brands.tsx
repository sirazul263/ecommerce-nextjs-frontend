import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { useRef } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const Brands = () => {
  const brands = [
    "brand-1.png",
    "brand-2.png",
    "brand-3.png",
    "brand-4.png",
    "brand-5.png",
    "brand-6.png",
    "brand-3.png",
  ];

  // Refs for custom navigation buttons
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="pb-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-semibold">
            <span className="text-primary">Featured</span> Brands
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
          {brands.map((src, idx) => (
            <SwiperSlide key={idx} className="flex justify-center">
              <img
                className="hover:grayscale transition duration-300 ease-in-out max-h-20"
                src={`assets/img/banner/${src}`}
                alt={`brand-${idx + 1}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Brands;
