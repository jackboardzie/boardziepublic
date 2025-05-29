import dynamic from "next/dynamic";
import Seo from "../../common/Seo";
import Header6 from "../../header/header-6";
import Hero6 from "../../hero/hero-6/Search_hero";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import Head from "next/head";

const Home_6 = ({ result }) => {
  const { t} = useTranslation();

  return (
    <>
    <Head><meta name="description" content={t('homepage_front_heading')}/></Head>
      <Seo pageTitle={t('homepage_front_heading')} />
      <Header6 />
      <Hero6 />
    </>
  );
};

export default dynamic(() => Promise.resolve(Home_6), { ssr: false });