import LoginMain from "@/components/Auth/LoginMain";
import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import { authCheck } from "@/lib/authCheck";
import Head from "next/head";

const LoginPage = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Login", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Login</title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">
            <div className="flex justify-center">
              <div className="w-full lg:w-10/12">
                <div className="flex flex-wrap -mx-4 items-center">
                  {/* Login form */}
                  <div className="w-full lg:w-5/12 px-4 mb-10 lg:mb-0">
                    <LoginMain />
                  </div>
                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-1/12 px-4" />

                  {/* Image */}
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
export default LoginPage;
