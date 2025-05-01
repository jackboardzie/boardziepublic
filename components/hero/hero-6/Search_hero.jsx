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
      className="relative h-[calc(100vh-72px)]"
      style={{
        backgroundSize: "cover",
        paddingTop: "0px",
        paddingBottom: "0px",
      }}
    >
      <div className="h-[inherit]">
        <BillboardMap/>
        {/* <MainFilterSearchBox locale={locale} /> */}
      </div>
    </section>
  );
};

export default Index;
