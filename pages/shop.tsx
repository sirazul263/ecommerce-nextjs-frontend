import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import FilterSection from "@/components/Shop/FilterSection";
import ProductSection from "@/components/Shop/ProductSection";
import Head from "next/head";

const ShopPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Shop</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap -mx-4">
              <div className="w-full lg:w-9/12 px-4">
                <ProductSection />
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
export default ShopPage;
