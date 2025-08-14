import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import { Sidebar } from "@/components/Profile/Sidebar";
import { authCheck } from "@/lib/authCheck";
import Head from "next/head";

const TrackOrderPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Track Orders", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Track Orders</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">
            <div className="flex min-h-screen flex-col">
              <div className="max-w-7xl mx-auto p-5 flex w-full grow gap-5">
                <Sidebar className="sticky top-[5.50rem] h-fit hidden sm:block flex-none space-y-3 rounded-2xl bg-card px-3 py-5 lg:px-5 shadow-sm xl:w-80" />
                <p>Track Orders</p>
              </div>
              <Sidebar className="sticky bottom-0 flex w-full justify-center gap-5 border-t bg-card p-3 sm:hidden" />
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export const getServerSideProps = authCheck(
  async (ctx) => {
    return { props: {} };
  },
  { requiresAuth: true }
);
export default TrackOrderPage;
