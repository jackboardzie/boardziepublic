import Aos from "aos";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SrollTop from "../components/common/ScrollTop";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "swiper/css/effect-cards";
import "aos/dist/aos.css";
import "../styles/index.scss";
import "../styles/searchComp.css";
import { Toaster } from "react-hot-toast";
import * as cookie from "cookie";
import NoteState from "../components/context/NoteState";
import { AuthProvider } from "../components/context/AuthContext";
import Alert from "../components/common/Alert";
import ModalProvider from "../components/common/ModalProvider";
import MainContextProvider from "../components/context/MainContext";
import { HookContextProvider } from "../components/context/HookContext";
import "../i18n";
import { appWithTranslation, useTranslation } from "next-i18next";
import axios from "axios";
import { BillboardContextProvider } from "@/components/context/BillboardContext";
import { TypingProvider } from "@/components/context/TypingContext";
import { SocketProvider } from "@/components/context/SocketContext";
if (typeof window !== "undefined") {
  require("bootstrap/dist/js/bootstrap");
}

function App({ Component, pageProps, user }) {
  const [queryClient] = useState(() => new QueryClient());
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((reg) => console.log('SW registered:', reg))
        .catch((err) => console.error('SW registration failed:', err));
    }
  }, []);
  
  useEffect(() => {
    Aos.init({
      duration: 1200,
      once: true,
    });
  }, []);

  return (
    <main className="">
      <QueryClientProvider client={queryClient}>
        <AuthProvider initialUser={user}>
          <SocketProvider>
            <HookContextProvider>
              <BillboardContextProvider>
                <NoteState>
                  <MainContextProvider>
                    <TypingProvider>
                      <Alert />
                      <Component {...pageProps} />
                      <ModalProvider />
                      <Toaster position="bottom-right" />
                      <SrollTop />
                    </TypingProvider>
                  </MainContextProvider>
                </NoteState>
              </BillboardContextProvider>
            </HookContextProvider>
          </SocketProvider>
        </AuthProvider>
      </QueryClientProvider>
    </main>
  );
}

App.getInitialProps = async ({ ctx }) => {
  let user = null;
  try {
    if (ctx.req) {
      const { token } = ctx.query;
      const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/profile/getUser`;
      const cookies = cookie.parse(ctx.req.headers.cookie || "");
      const authToken = cookies.authToken || token || "";
      if (authToken) {
        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        user = res.data.user;
      }
    }
  } catch (error) {
    console.error("User not authenticated", error);
  }

  return { user };
};

export default appWithTranslation(App);
