import AppButton from "./AppButton";
import ContactInfo from "./ContactInfo";
import Copyright from "./Copyright";
import FooterContent from "./FooterContent";
import Social from "../../common/social/Social";
// import Subscribe from "./Subscribe";
// import Image from "next/image";

const index = () => {
  return (
    <footer className="footer -type-2 !bg-blue-900 pb-[5rem] md:pb-0 text-white">
      <div className="container">
        <div className="pt-60 pb-60">
          <div className="row y-gap-40 justify-between xl:justify-start">
            <div className="col-xl-4 col-lg-6">
              <section className="col-auto">
                <div className="">
                  <img unoptimized src="/img/general/boardzie-inverse-logo.png" />
                </div>

              </section>
              <div className="row y-gap-30 justify-between pt-30">
                <ContactInfo />
                <div className="col-sm-6">
                  <h5 className="text-16 fw-500 mb-10">
                    Follow us on social media
                  </h5>
                  <div className="d-flex x-gap-20 items-center">
                    <Social />
                  </div>
                </div>
              </div>

            </div>

            <div className="col-lg-6 md:pt-[4.5rem]">
              <div className="row y-gap-30">

                <FooterContent />
              </div>
            </div>
          </div>
        </div>
        {/* End footer top */}
        {/* <div className="row x-gap-20 y-gap-15 pt-10 lg:mx-auto lg:w-[30rem]">
          <div className="col-12 flex justify-center">
            <h5 className="text-16 fw-500">Your all-in-one travel app</h5>
          </div>
          <div className="lg:flex my-2 gap-y-2 lg:gap-2  ">
            <AppButton />
          </div>
        </div> */}
        <div className="py-20 border-top-white-15">
          <Copyright />
        </div>
      </div>
    </footer>
  );
};

export default index;
