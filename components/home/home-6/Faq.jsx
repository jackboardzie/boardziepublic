import { useTranslation } from "react-i18next";

const Faq = () => {
  const {t} = useTranslation()
  const faqContent = [
    {
      id: 1,
      collapseTarget: "One",
      title: "testimonial_q_1",
      content: `testimonial_c_1`,
    },
    {
      id: 2,
      collapseTarget: "Two",
      title: "testimonial_q_2",
      content: `testimonial_c_2`,
    },
    {
      id: 3,
      collapseTarget: "Three",
      title: "testimonial_q_3",
      content: `testimonial_c_3`,
    },
    {
      id: 4,
      collapseTarget: "Four",
      title: "testimonial_q_4",
      content: `testimonial_c_4`,
    },
    {
      id: 5,
      collapseTarget: "Five",
      title: "testimonial_q_5",
      content: `testimonial_c_5`,
    },
  ];
  return (
    <>
      {faqContent.map((item) => (
        <div className="col-12" key={item.id}>
          <div className="accordion__item px-20 py-20 border-light rounded-4">
            <div
              className="accordion__button d-flex items-center"
              data-bs-toggle="collapse"
              data-bs-target={`#${item.collapseTarget}`}
            >
              <div className="accordion__icon size-[40px] flex-center bg-light-2 rounded-full mr-20">
                <i className="icon-plus" />
                <i className="icon-minus" />
              </div>
              <div className="button text-dark-1 text-start">{t(item.title)}</div>
            </div>
            {/* End accordion button */}

            <div
              className="accordion-collapse collapse"
              id={item.collapseTarget}
              data-bs-parent="#Faq1"
            >
              <div className="pt-15 pl-60">
                <p className="text-15">{t(item.content)}</p>
              </div>
            </div>
            {/* End accordion conent */}
          </div>
        </div>
      ))}
    </>
  );
};

export default Faq;
