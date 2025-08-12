import Link from "next/link";
import { Checkbox } from "../ui/checkbox";
import { Filter } from "lucide-react";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { MdArrowRightAlt } from "react-icons/md";
import Rating from "../Common/Rating";
import * as Slider from "@radix-ui/react-slider";
import { useState } from "react";
import { numberWithCommas } from "@/lib/utils";

const FilterSection = () => {
  const categories = [
    " Shoes & Bags",
    "Blouses & Shirts",
    "Dresses",
    "Swimwear",
    "Beauty",
    "Jewelry & Watch",
    "Accessories",
  ];

  const colors = [
    {
      title: "Red",
      value: "Red",
      count: 56,
    },
    {
      title: "Green",
      value: "Green",
      count: 78,
    },
    {
      title: "Blue",
      value: "Blue",
      count: 54,
    },
  ];
  const conditions = [
    {
      title: "New",
      value: "New",
      count: 1506,
    },
    {
      title: "Refurbished",
      value: "Refurbished",
      count: 27,
    },
    {
      title: "Used",
      value: "Used",
      count: 45,
    },
  ];

  const [value, setValue] = useState<[number, number]>([20, 100000]);

  return (
    <div className="mt-5 ">
      {/* Categories */}
      <div className="mb-8 border rounded p-4">
        <h5 className="relative text-gray-600 font-medium pb-[10px] text-[16px] border-b border-[#e2e9e1] after:content-[''] after:w-[50px] after:h-[2px] after:absolute after:bottom-0 after:left-0 after:bg-[#f15412]">
          Category
        </h5>
        <ul className="space-y-2 mt-5 text-sm font-normal text-gray-700">
          {categories.map((category, i) => (
            <li key={i} className="mb-3">
              <Link
                href="/shop"
                className="hover:text-primary transition-all duration-300 inline-block transform hover:translate-x-1"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Filter by Price */}
      <div className="mb-8 border rounded p-4">
        <div className="mb-5 pb-2 border-b border-gray-300">
          <h5 className="font-semibold text-sm text-gray-600 mb-2">
            Fill by price
          </h5>
        </div>
        <div>
          <div className="mb-4">
            <div id="slider-range" className="mb-3"></div>
            <div>
              <div className="w-full max-w-md">
                <Slider.Root
                  className="relative flex items-center select-none touch-none w-full h-4"
                  value={value}
                  onValueChange={(val: number[]) =>
                    setValue(val as [number, number])
                  }
                  min={0}
                  max={100000}
                  step={10}
                  aria-label="Price range"
                >
                  <Slider.Track className="bg-[#222222] relative grow rounded-full h-[5px]">
                    <Slider.Range className="absolute bg-orange-500 rounded-full h-full" />
                  </Slider.Track>
                  <Slider.Thumb className="block w-4 h-4 bg-orange-500 rounded-full shadow-lg" />
                  <Slider.Thumb className="block w-4 h-4 bg-orange-500 rounded-full shadow-lg" />
                </Slider.Root>
              </div>
              <p className="mt-2 text-gray-600 text-sm mb-1">Price Range</p>
              <div className="flex font-semibold text-sm">
                <p>৳ {numberWithCommas(value[0])}</p>
                <p className="mx-1">-</p>
                <p>৳ {numberWithCommas(value[1])}</p>
              </div>
            </div>
          </div>

          {/* Color */}
          <div className="mb-4">
            <label className="font-semibold text-gray-600 text-sm">Color</label>
            <div className="space-y-2 mt-2">
              {colors.map((color, i) => (
                <div key={i}>
                  <Checkbox label={`${color.title} (${color.count})`} />
                </div>
              ))}
            </div>
          </div>

          {/* Item Condition */}
          <div className="mb-4">
            <label className="font-semibold text-gray-600 text-sm">
              Item Condition
            </label>
            <div className="space-y-2 mt-2">
              {conditions.map((condition, i) => (
                <div key={i}>
                  <Checkbox label={`${condition.title} (${condition.count})`} />
                </div>
              ))}
            </div>
          </div>

          <Button type="button" size={"icon"} className="px-15 rounded">
            <Filter /> Filter
          </Button>
        </div>
      </div>

      {/* New Products */}
      <div className="mb-8 p-6 border rounded-lg">
        <div className="mb-5 pb-2 border-b border-gray-300">
          <h5 className="font-semibold text-gray-600 text-sm mb-2">
            New products
          </h5>
        </div>

        {[
          {
            img: "assets/img/shop/thumbnail-3.jpg",
            title: "Chen Cardigan",
            price: "$99.50",
            rating: 4.5,
          },
          {
            img: "assets/img/shop/thumbnail-4.jpg",
            title: "Chen Sweater",
            price: "$89.50",
            rating: 4,
          },
          {
            img: "assets/img/shop/thumbnail-5.jpg",
            title: "Colorful Jacket",
            price: "$25",
            rating: 3,
          },
        ].map((item, idx) => (
          <div key={idx} className="flex items-start mt-4">
            <div className="w-20 h-20 flex-shrink-0">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div className="ml-3">
              <h6 className="font-medium text-sm">
                <a href="product-details.html" className="hover:text-blue-600">
                  {item.title}
                </a>
              </h6>
              <p className="text-gray-600 text-sm mt-1">{item.price}</p>
              <Rating rating={item.rating} />
            </div>
          </div>
        ))}
      </div>

      {/* Banner */}
      <div className="relative hidden lg:block mb-10">
        <img
          src="assets/img/banner/banner-11.jpg"
          alt="Women Zone"
          className="rounded-lg"
        />
        <div className="absolute top-1/3 left-4">
          <span className="block text-gray-400 text-sm">Women Zone</span>
          <h4 className="text-lg font-semibold leading-snug my-3">
            Save 17% on <br /> Office Dress
          </h4>
          <motion.button
            type="button"
            className="btn bg-transparent flex items-center  text-primary text-sm"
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
  );
};
export default FilterSection;
