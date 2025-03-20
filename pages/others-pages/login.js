import dynamic from "next/dynamic";
import CallToActions from "../../components/common/CallToActions";
import Seo from "../../components/common/Seo";
import DefaultHeader from "../../components/header/default-header";
import DefaultFooter from "../../components/footer/default";
import LoginWithSocial from "../../components/common/LoginWithSocial";
import LoginForm from "../../components/home/home-6/LoginForm";

const LogIn = ({ host }) => {
  return (
    <>
      <Seo pageTitle="Login" />
      <div className="header-margin"></div>
      <DefaultHeader />

      <section className="layout-pt-lg layout-pb-lg bg-blue-2">
        <div className="container">
          <div className="row justify-center">
            <div className="col-xl-6 col-lg-7 col-md-9">
              <div className="px-50 py-50 sm:px-20 sm:py-20 bg-white shadow-4 rounded-4">
                <LoginForm host={host}/>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CallToActions />
      <DefaultFooter />
    </>
  );
};

export async function getServerSideProps() {
  const host = process.env.NEXT_PUBLIC_HOST
  return {
    props: {
      host
    }
  }
}
export default dynamic(() => Promise.resolve(LogIn), { ssr: false });
