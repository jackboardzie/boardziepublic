import { useRouter } from "next/router";
import MainFilterSearchBox from "./MainFilterSearchBox_working";
import { useTranslation } from "react-i18next";
import BillboardMap from "./MapBox";
const Index = ({ show_form }) => {
  const { t } = useTranslation();
  const { locale } = useRouter();
  return (
    // before:bg-[url('/img/backgrounds/background-search.jpg')]
    <section
      className="relative "
      style={{
        backgroundSize: "cover",
        paddingTop: "0px",
        paddingBottom: "0px",
      }}
    >
      <div className="">
        <BillboardMap/>
        {/* <MainFilterSearchBox locale={locale} /> */}
      </div>
    </section>
  );
};

export default Index;
