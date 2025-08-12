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

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(() => new QueryClient());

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
