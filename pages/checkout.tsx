import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import Head from "next/head";

const CheckoutPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Checkout", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Checkout</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">Checkout</div>
        </section>
      </Layout>
    </>
  );
};
export default CheckoutPage;
