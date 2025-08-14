import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import ChangePasswordForm from "@/components/Profile/ChangePasswordForm";
import { Sidebar } from "@/components/Profile/Sidebar";
import { authCheck } from "@/lib/authCheck";
import Head from "next/head";

const ChangePasswordPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Change Password", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Change Password</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">
            <div className="flex min-h-screen flex-col">
              <div className="max-w-7xl mx-auto md:p-5 flex w-full grow gap-5">
                <Sidebar className="sticky top-[5.50rem] h-fit hidden sm:block flex-none space-y-3 rounded-2xl bg-card px-3 py-5 lg:px-5 shadow-sm xl:w-80" />
                <div className="w-full">
                  <h3 className="mt-5 text-2xl font-bold flex justify-center">
                    Change Password
                  </h3>
                  <div className="w-full flex justify-center">
                    <ChangePasswordForm />
                  </div>
                </div>
              </div>
              <Sidebar className="sticky bottom-0 flex w-full justify-center gap-5 border-t bg-card p-3 sm:hidden overflow-hidden" />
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
export default ChangePasswordPage;
