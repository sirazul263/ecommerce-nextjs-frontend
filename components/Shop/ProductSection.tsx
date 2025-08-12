import ProductCard from "../Product/ProductCard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { FiChevronDown, FiSliders } from "react-icons/fi";
import { GrAppsRounded } from "react-icons/gr";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const ProductSection = () => {
  const productsList = [
    {
      name: "Colorful Pattern Shirts",
      slug: "colorful-pattern-shirts",
      category: "Clothing",
      price: 245.8,
      offerPrice: 238.85,
      rating: 4,
      percentage: 90,
      images: [
        "assets/img/shop/product-1-1.jpg",
        "assets/img/shop/product-1-2.jpg",
      ],
      tag: "Hot",
    },
    {
      name: "Plain Color Pocket Shirts",
      slug: "plain-color-pocket-shirts",
      category: "Clothing",
      price: 255.8,
      offerPrice: 138.85,
      rating: 4,
      percentage: 50,
      images: [
        "assets/img/shop/product-2-1.jpg",
        "assets/img/shop/product-2-2.jpg",
      ],
      tag: "New",
    },
    {
      name: "Vintage Floral Oil Shirts",
      slug: "vintage-floral-oil-shirts",
      category: "Shirts",
      price: 445.8,
      offerPrice: 338.85,
      rating: 4,
      percentage: 95,
      images: [
        "assets/img/shop/product-3-1.jpg",
        "assets/img/shop/product-3-2.jpg",
      ],
      tag: "Best Sell",
    },
    {
      name: "Colorful Hawaiian Shirts",
      slug: "colorful-hawaiian-shirts",
      category: "Clothing",
      price: 235.8,
      offerPrice: 123.85,
      rating: 4,
      percentage: 70,
      images: [
        "assets/img/shop/product-4-1.jpg",
        "assets/img/shop/product-4-2.jpg",
      ],
      tag: "Sale",
    },
    {
      name: "Flowers Sleeve Lapel Shirt",
      slug: "flowers-sleeve-lapel-shirt",
      category: "Shirt",
      price: 45.8,
      offerPrice: 28.85,
      rating: 4,
      percentage: 70,
      images: [
        "assets/img/shop/product-5-1.jpg",
        "assets/img/shop/product-5-2.jpg",
      ],
      tag: "-30%",
    },
    {
      name: "Ethnic Floral Casual Shirts",
      slug: "ethnic-floral-casual-shirts",
      category: "Shirts",
      price: 245.8,
      offerPrice: 238.85,
      rating: 4,
      percentage: 70,
      images: [
        "assets/img/shop/product-6-1.jpg",
        "assets/img/shop/product-6-2.jpg",
      ],
      tag: "-22%",
    },
    {
      name: "Stitching Hole Sandals",
      slug: "stitching-hole-sandals",
      category: "Shoes",
      price: 1286,
      offerPrice: 1275.85,
      rating: 4,
      percentage: 98,
      images: [
        "assets/img/shop/product-7-1.jpg",
        "assets/img/shop/product-7-2.jpg",
      ],
      tag: "New",
    },
    {
      name: "Mens Porcelain Shirt",
      slug: "mens-porcelain-shirt",
      category: "Shirt",
      price: 245.8,
      offerPrice: 238.85,
      rating: 4,
      percentage: 70,
      images: [
        "assets/img/shop/product-8-1.jpg",
        "assets/img/shop/product-8-2.jpg",
      ],
      tag: null,
    },
  ];
  const [page, setPage] = useState<number>(1);

  return (
    <section className="my-5">
      <div className="shop-product-filter flex flex-col md:flex-row justify-between items-center mb-6">
        <div className="total-product mb-4 md:mb-0">
          <p>
            We found{" "}
            <strong className="text-orange-500 font-semibold">688</strong> items
            for you!
          </p>
        </div>

        <div className="flex space-x-6">
          {/* Show items per page */}
          <DropdownMenu>
            <DropdownMenuTrigger className="text-xs bg-[#f7f8f9] inline-flex items-center space-x-2 border border-gray-300 rounded-full px-5 py-3 text-gray-500 cursor-pointer select-none">
              <GrAppsRounded size={16} />
              <span>Show:</span>
              <span className=" flex items-center">
                50 <FiChevronDown className="ms-2" />
              </span>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-28">
              {["50", "100", "150", "200", "All"].map((item) => (
                <DropdownMenuItem
                  key={item}
                  className="cursor-pointer hover:bg-orange-100 rounded-md"
                >
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Sort by */}
          <DropdownMenu>
            <DropdownMenuTrigger className="text-xs bg-[#f7f8f9] inline-flex items-center space-x-2 border border-gray-300 rounded-full px-5 py-3 text-gray-500 cursor-pointer select-none">
              <FiSliders />
              <span>Sort by:</span>
              <span className="flex items-center">
                Featured <FiChevronDown className="ms-2" />
              </span>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-40">
              {[
                "Featured",
                "Price: Low to High",
                "Price: High to Low",
                "Release Date",
                "Avg. Rating",
              ].map((item) => (
                <DropdownMenuItem
                  key={item}
                  className="cursor-pointer hover:bg-orange-100 rounded-md"
                >
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
        {productsList.map((product, i) => (
          <ProductCard key={i} product={product} />
        ))}
      </div>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </section>
  );
};
export default ProductSection;
