import Slider from "react-slick";

const Categories = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
        },
      },

      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 520,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  const catContent = [
    { id: 1, icon: "icon-globe", catName: "Language",catDesc:'Moroco Chinese' },
    { id: 2, icon: "icon-bar-chart-2", catName: "Average",catDesc:'$66.04 /per day' },
    { id: 4, icon: "icon-rating", catName: "Rating",catDesc:'4.7' },
    { id: 5, icon: "icon-home", catName: "Drive on",catDesc:'Right-hand side' },
    { id: 5, icon: "icon-car", catName: "Country Code",catDesc:'+351' },
    { id: 6, icon: "icon-yatch", catName: " Speed Limit Within Town",catDesc:'50 km/h' },
    { id: 7, icon: "icon-tickets", catName: " Average Car Rental Health",catDesc:'4 days' },
  ];
  return (
    <Slider {...settings}>
      {catContent.map((item) => (
        <div className="col h-max" style={{height:'max-content'}} key={item.id}>
          <button style={{height:'8.3rem'}} className="d-flex flex-column justify-center px-20 py-15 rounded-4 border-light text-16 lh-14 fw-500 col-12">
            <i className={`${item.icon} text-25 mb-10`} />
            {item.catName}
            <p>{item.catDesc}</p>
          </button>
        </div>
      ))}
    </Slider>
  );
};

export default Categories;
