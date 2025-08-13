import BreadcrumbSection from "@/components/Common/BreadcrumbSection";
import Layout from "@/components/Layout/Layout";
import Head from "next/head";
import { GetServerSideProps } from "next";
import { verifyEmail } from "@/services/auth/verifyEmail";
import { authCheck } from "@/lib/authCheck";

interface VerifyEmailProps {
  status: "success" | "error";
  message: string;
}

const VerifyEmailPage = ({ status, message }: VerifyEmailProps) => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Verify Email", isCurrent: true },
  ];

  return (
    <>
      <Head>
        <title>Verify Email </title>
      </Head>
      <Layout>
        <section className="pb-20">
          <BreadcrumbSection items={breadcrumbItems} />
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-center p-4">
              {status === "success" && (
                <div className="bg-green-100 text-green-800 p-6 rounded-md shadow-md">
                  <h2 className="text-xl font-semibold">Email Verified!</h2>
                  <p>{message}</p>
                </div>
              )}

              {status === "error" && (
                <div className="bg-red-100 text-red-800 p-6 rounded-md shadow-md">
                  <h2 className="text-xl font-semibold">Verification Failed</h2>
                  <p>{message}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = authCheck(
  async (context) => {
    const token = context.query.token as string;
    if (!token) {
      return {
        props: { status: "error", message: "Invalid verification link." },
      };
    }
    try {
      const res = await verifyEmail(token);
      if (res.status === 200) {
        return { props: { status: "success", message: res.message } };
      } else {
        return { props: { status: "error", message: res.message } };
      }
    } catch (err) {
      return { props: { status: "error", message: "Something went wrong." } };
    }
  },
  { authOnly: true }
);

export default VerifyEmailPage;
