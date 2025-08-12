import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import Head from "next/head";

const WishListPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Shop Wishlist", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Wish List </title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4"></div>
        </section>
      </Layout>
    </>
  );
};
export default WishListPage;
