import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import Head from "next/head";

const CartPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Your Cart", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Cart </title>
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
export default CartPage;
