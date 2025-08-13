import "@/styles/globals.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import type { AppProps } from "next/app";
import { Poppins } from "next/font/google";
import { PagesProgressBar as ProgressBar } from "next-nprogress-bar";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuthStore } from "@/store/useAuthStore";
import { parseCookies } from "nookies";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function App({
  Component,
  pageProps,
  initialAuth,
}: AppProps & { initialAuth?: any }) {
  const [queryClient] = useState(() => new QueryClient());

  // Hydrate Zustand store directly
  useAuthStore.setState({
    authToken: initialAuth?.authToken || null,
    authUser: initialAuth?.authUser || null,
  });

  return (
    <main className={poppins.className}>
      <QueryClientProvider client={queryClient}>
        <Component {...pageProps} />
        <ProgressBar
          height="4px"
          color="#fffd00"
          options={{ showSpinner: false }}
          shallowRouting
        />
      </QueryClientProvider>
    </main>
  );
}

// Get auth cookies on server-side and pass them as initial props
App.getInitialProps = async ({ ctx }: any) => {
  const cookies = parseCookies(ctx);
  const authToken = cookies.authToken || null;
  const authUser = cookies.authUser ? JSON.parse(cookies.authUser) : null;

  return {
    initialAuth: {
      authToken,
      authUser,
    },
  };
};
