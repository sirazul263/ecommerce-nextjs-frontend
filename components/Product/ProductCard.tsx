import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/card";
import { MdOutlineStarRate } from "react-icons/md";
import IconWithToolTip from "../Common/IconWithTooltip";
import { easeOut } from "framer-motion";
import { cn, numberWithCommas } from "@/lib/utils";
import { useRouter } from "next/router";

interface ProductCardProps {
  product: {
    name: string;
    slug: string;
    category: string;
    price: number;
    offerPrice: number;
    rating?: number;
    percentage?: number;
    images?: string[];
    tag: string | null;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const router = useRouter();

  const [isHovered, setIsHovered] = useState(false);
  const [isHoverLeft, setIsHoverLeft] = useState(false);
  const firstImgVariants = {
    normal: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.3, ease: easeOut },
    },
    zoomedOut: {
      scale: 0.9,
      opacity: 1,
      transition: { duration: 1.3, ease: easeOut },
    },
    hidden: { opacity: 0, transition: { duration: 0.3, ease: easeOut } },
  };

  const secondImgVariants = {
    hidden: {
      opacity: 0,
      scale: 1,
      transition: { duration: 0.3, ease: easeOut },
    },
    zoomedIn: {
      opacity: 1,
      scale: 1.1,
      transition: { duration: 1.3, ease: easeOut },
    },
  };

  const getTag = {
    Hot: "bg-[#ff75a0]",
    New: "bg-[#99bbad]",
    Sale: "bg-[#a1cae2]",
    "Best Sell": "bg-[#ffab73]",
  };
  return (
    <Card className="p-2">
      <CardContent className="px-1">
        <div className="relative group">
          <div
            className="relative cursor-pointer h-[300px] overflow-hidden rounded-2xl"
            onMouseEnter={() => {
              setIsHovered(true);
              setIsHoverLeft(false);
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              setIsHoverLeft(true);
              setTimeout(() => setIsHoverLeft(false), 300);
            }}
          >
            <motion.img
              src={product.images?.[0]}
              alt="First"
              className="w-full h-full object-cover"
              animate={
                isHovered ? "hidden" : isHoverLeft ? "zoomedOut" : "normal"
              }
              variants={firstImgVariants}
            />

            <motion.img
              src={product.images?.[1]}
              alt="Second"
              className="absolute inset-0 w-full h-full object-cover"
              animate={isHovered ? "zoomedIn" : "hidden"}
              variants={secondImgVariants}
            />

            {/* Action Buttons centered & shown only on hover */}
            <div
              className="absolute inset-0 flex justify-center items-center space-x-3
                bg-opacity-25 opacity-0 pointer-events-none
               group-hover:opacity-100 group-hover:pointer-events-auto
               transition-opacity duration-300"
              onClick={() => router.push("/product-details")}
            >
              {[
                { name: "view", message: "Quick view" },
                { name: "wishlist", message: "Add To Wishlist" },
                { name: "compare", message: "Compare" },
              ].map((btn, i) => (
                <IconWithToolTip
                  key={i}
                  name={btn.name}
                  message={btn.message}
                />
              ))}
            </div>
          </div>

          {/* Badge */}
          {product.tag && (
            <div className="absolute top-2 left-2">
              <span
                className={cn(
                  "text-white text-[11px] px-3 py-1 rounded-full",
                  product.tag && product.tag in getTag
                    ? getTag[product.tag as keyof typeof getTag]
                    : "bg-[#ff75a0]"
                )}
              >
                {product.tag}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <div className="mb-1 text-xs text-gray-400">
            <a href="/shop" className="hover:text-primary">
              {product.category}
            </a>
          </div>
          <h2 className="text-sm font-semibold ">
            <a href="/product-details" className="hover:text-primary">
              {product.name}
            </a>
          </h2>
          <div className="text-sm text-yellow-500 flex items-center">
            {[...Array(product.rating).keys()].map((num) => (
              <MdOutlineStarRate key={num} />
            ))}

            <span className="text-gray-500 font-medium ms-2">90%</span>
          </div>
          <div className="flex justify-between items-center mb-1">
            <div className="product-price mb-1">
              <span className="text-lg font-semibold text-primary mr-2">
                ৳ {numberWithCommas(product.offerPrice)}
              </span>
              <span className="text-sm text-gray-400 line-through">
                ৳ {numberWithCommas(product.price)}
              </span>
            </div>
            <IconWithToolTip name={"cart"} message={"Add to Cart"} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
