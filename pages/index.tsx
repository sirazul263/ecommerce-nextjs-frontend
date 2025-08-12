import Banner from "@/components/Home/Banner";
import Brands from "@/components/Home/Brands";
import FeaturedSection from "@/components/Home/FeaturedSection";
import LearnMore from "@/components/Home/LearnMore";
import PopularCategories from "@/components/Home/PopularCategories";
import ProductsSection from "@/components/Home/ProductsSection";
import Layout from "@/components/Layout/Layout";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>E-Commerce</title>
      </Head>
      <Layout>
        <Banner />
        <FeaturedSection />
        <ProductsSection />
        <LearnMore />
        <PopularCategories />
        <Brands />
      </Layout>
    </>
  );
}
