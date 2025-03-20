import Aos from "aos";
import { useEffect, useState } from "react";
import SrollTop from "../components/common/ScrollTop";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "swiper/css/effect-cards";
import "aos/dist/aos.css";
import "../styles/index.scss";
import "../styles/searchComp.css";
// import { Provider } from "react-redux";
// import { store } from "../appi/store";
import NoteState from "../components/context/NoteState";
import CheckAuth from "../components/common/CheckAuth";
import Alert from "../components/common/Alert";
import ModalProvider from "../components/common/ModalProvider";
import MainContextProvider from "../components/context/MainContext";
import "../i18n";
import { appWithTranslation, useTranslation } from "next-i18next";
import { useRouter } from "next/router";
if (typeof window !== "undefined") {
  require("bootstrap/dist/js/bootstrap");
}

function App({ Component, pageProps }) {
  const [showOther, handleData] = useState(false);
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  const router = useRouter();
  useEffect(() => {
    Aos.init({
      duration: 1200,
      once: true,
    });
  }, []);

  // This effect runs when the route changes
  useEffect(() => {
    // document.documentElement.lang = router.locale;

    // Change the language based on the route
    i18n.changeLanguage(router.locale);
  }, [router.locale]);
  return (
    <main>
      <NoteState>
        {/* {!loading&&  */}
        <MainContextProvider>
            <CheckAuth setLoading={setLoading} handleData={handleData} />
            <Alert />
            <Component {...pageProps} />
            <ModalProvider />
            {/* <NavigationBottom/> */}
            <SrollTop />
        </MainContextProvider>
        {/* } */}
      </NoteState>
    </main>
  );
}

export default appWithTranslation(App);
