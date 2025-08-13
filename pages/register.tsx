import RegisterMain from "@/components/Auth/RegisterMain";
import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import { authCheck } from "@/lib/authCheck";
import Head from "next/head";

const RegisterPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Register", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Register</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">
            <div className="flex justify-center">
              <div className="w-full lg:w-10/12">
                <div className="flex flex-wrap -mx-4 items-center justify-center">
                  <div className="w-full lg:w-5/12 px-4 mb-10 lg:mb-0">
                    <RegisterMain />
                  </div>
                  <div className="hidden lg:block lg:w-1/12 px-4" />
                  <div className="w-full lg:w-6/12 px-4">
                    <img
                      src="assets/img/login.png"
                      alt="Login Illustration"
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                </div>
              </div>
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
  { authOnly: true }
);
export default RegisterPage;
