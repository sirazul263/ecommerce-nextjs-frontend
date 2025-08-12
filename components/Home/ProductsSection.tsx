import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LiaAngleDoubleRightSolid } from "react-icons/lia";
import { motion } from "framer-motion";
import ProductCard from "../Product/ProductCard";

const ProductsSection = () => {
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
  return (
    <div className="container ">
      <Tabs defaultValue="Featured" className="w-full">
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger
              value="Featured"
              className="transition-transform hover:-translate-y-1 hover:text-primary hover:bg-[#fde1bd]"
            >
              Featured
            </TabsTrigger>
            <TabsTrigger
              value="Popular"
              className="transition-transform hover:-translate-y-1 hover:text-primary hover:bg-[#fde1bd]"
            >
              Popular
            </TabsTrigger>
            <TabsTrigger
              value="New"
              className="transition-transform hover:-translate-y-1 hover:text-primary hover:bg-[#fde1bd]"
            >
              New Added
            </TabsTrigger>
          </TabsList>
          <div className="hidden md:block">
            <motion.button
              type="button"
              className="btn bg-transparent flex items-center font-semibold text-primary text-sm border-b-2 border-[#cce7d0]"
              initial="initial"
              whileHover="hover"
            >
              View More{" "}
              <motion.span
                className="ms-1"
                variants={{
                  initial: { x: 0 },
                  hover: { x: 5 },
                }}
              >
                <LiaAngleDoubleRightSolid />
              </motion.span>
            </motion.button>
          </div>
        </div>

        <TabsContent value="Featured">
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-7">
            {productsList.map((product, i) => (
              <ProductCard key={i} product={product} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="Popular">
          <p>This is content for Tab Two.</p>
        </TabsContent>
        <TabsContent value="New">
          <p>This is content for Tab Three.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default ProductsSection;
