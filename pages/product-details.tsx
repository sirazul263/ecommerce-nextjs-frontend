import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import Description from "@/components/Product/Description";
import ProductDetailsMain from "@/components/Product/ProductDetailsMain";
import FilterSection from "@/components/Shop/FilterSection";
import Head from "next/head";

const ProductDetailsPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Fashion", href: "/shop" },
    { label: "Abstract Print Patchwork Dress", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Product Details</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4 mt-10">
            <div className="flex flex-wrap -mx-4">
              <div className="w-full lg:w-9/12 px-4 mt-5">
                <ProductDetailsMain />
                <Description />
              </div>
              <div className="w-full lg:w-3/12 px-4">
                <FilterSection />
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};
export default ProductDetailsPage;
