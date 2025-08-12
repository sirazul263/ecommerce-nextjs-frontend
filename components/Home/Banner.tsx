import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
SwiperCore.use([Navigation]);
const Banner = () => {
  return (
    <section className="relative pt-5">
      <div className="overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="w-full h-[450px]"
        >
          <SwiperSlide>
            <div className="w-full">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
                  {/* Text Content */}
                  <div>
                    <div>
                      <h4 className=" text-2xl font-medium mb-5">
                        Trade-in offer
                      </h4>
                      <h2 className="font-extrabold text-3xl md:text-4xl mb-5">
                        Supper value deals
                      </h2>
                      <h1 className="font-extrabold text-4xl md:text-5xl text-primary mb-4">
                        On all products
                      </h1>
                      <p className="text-gray-500 font-normal mb-6">
                        Save more with coupons &amp; up to 70% off
                      </p>
                      <button
                        type="button"
                        className="btn inline-block text-primary border-0 bg-no-repeat bg-center bg-cover py-[14px] ps-[65px] pe-[80px]"
                        style={{
                          backgroundImage:
                            "url('assets/img/theme/btn-brush-bg-1.png')",
                        }}
                      >
                        Shop Now
                      </button>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="flex justify-center">
                    <img
                      src="assets/img/slider/slider-1.png"
                      alt="Slide 1"
                      className="max-w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full">
              <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
                  {/* Text Content */}
                  <div>
                    <div>
                      <h4 className=" text-2xl font-medium mb-5">
                        Hot promotions
                      </h4>
                      <h1 className="font-extrabold text-3xl md:text-4xl mb-5">
                        Fashion Trending
                      </h1>
                      <h1 className="font-extrabold text-4xl md:text-5xl text-[#d77f7a] mb-4">
                        Great Collection
                      </h1>
                      <p className="text-gray-500 font-normal mb-6">
                        Save more with coupons &amp; up to 20% off
                      </p>
                      <button
                        type="button"
                        className="btn inline-block text-primary border-0 bg-no-repeat bg-center bg-cover py-[14px] ps-[65px] pe-[80px]"
                        style={{
                          backgroundImage:
                            "url('assets/img/theme/btn-brush-bg-2.png')",
                        }}
                      >
                        Discover Now
                      </button>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="flex justify-center">
                    <img
                      src="assets/img/slider/slider-2.png"
                      alt="Slide 2"
                      className="max-w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          {/* Custom navigation buttons */}
          <div className="custom-prev absolute left-6 top-1/2 -translate-y-1/2 cursor-pointer bg-[#e8f6ea] w-[45px] h-[45px] rounded-full border border-[#cce7d0] flex items-center justify-center text-primary text-sm z-[100] transition-all duration-200 ease-out hover:bg-primary hover:text-white">
            <MdKeyboardArrowLeft size={24} />
          </div>
          <div className="custom-next absolute right-6 top-1/2 -translate-y-1/2 cursor-pointer bg-[#e8f6ea] w-[45px] h-[45px] rounded-full border border-[#cce7d0] flex items-center justify-center  text-primary text-sm z-[100] transition-all duration-200 ease-out hover:bg-primary hover:text-white">
            <MdKeyboardArrowRight size={24} />
          </div>
        </Swiper>
      </div>
    </section>
  );
};

export default Banner;
