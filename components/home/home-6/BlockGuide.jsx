import { useTranslation } from "react-i18next";

const BlockGuide = () => {
  const {t} = useTranslation()
  const blockContent = [
    {
      id: 1,
      icon: "/img/featureIcons/1/1.svg",
      title: "best_price_gurrante",
      text: `Get the most competitive rates on premium billboard advertising. Maximize your brand's reach without breaking the bank.`,
      delayAnim: "0",
    },
    {
      id: 2,
      icon: "/img/featureIcons/1/2.svg",
      title: "Easy_Quick_Booking",
      text: `Effortlessly find and book the perfect billboard location in minutes with our seamless online platform.`,
      delayAnim: "50",
    },
    {
      id: 3,
      icon: "/img/featureIcons/1/3.svg",
      title: "Customer_Care_24",
      text: `Our expert support team is available around the clock to assist you with all your billboard advertising needs.`,
      delayAnim: "100",
    },
  ];
  
  return (
    <>
      {blockContent.map((item) => (
        <div
          className="col-lg-4 col-md-6"
          data-aos="fade"
          data-aos-delay={item.delayAnim}
          key={item.id}
        >
          <div className="d-flex pr-30">
            <div className="d-flex justify-center">
              <img src={item.icon} alt="image" className="size-[50px]" />
            </div>
            <div className="ml-15">
              <h4 className="text-18 fw-500">{t(item.title)}</h4>
              <p className="text-15 mt-10">{item.text}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default BlockGuide;
