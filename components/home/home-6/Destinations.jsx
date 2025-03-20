import Link from "next/link";
import { useState } from "react";
import { destinations1 } from "../../../data/desinations";
import { useRouter } from "next/router";
const billboardLocations = [
  { name: "Times Square, New York City, NY", billboards: 50 },
  { name: "Sunset Boulevard, Los Angeles, CA", billboards: 100 },
  { name: "Las Vegas Strip, Las Vegas, NV", billboards: "Numerous Digital and Static" },
  { name: "Interstate 95 (I-95), Miami, FL", billboards: 200 },
  { name: "Interstate 10 (I-10), Houston, TX", billboards: 150 },
  { name: "Interstate 85 (I-85), Atlanta, GA", billboards: 120 },
  { name: "Interstate 94 (I-94), Chicago, IL", billboards: 130 },
  { name: "Interstate 45 (I-45), Dallas, TX", billboards: 100 },
  { name: "Broadway, Nashville, TN", billboards: 80 },
  { name: "Interstate 75 (I-75), Tampa, FL", billboards: 90 },
  { name: "Hollywood Boulevard, Los Angeles, CA", billboards: 70 },
  { name: "Magnificent Mile, Chicago, IL", billboards: 60 },
  { name: "The Strip, Las Vegas, NV", billboards: "Numerous LED Boards" },
  { name: "Downtown, Austin, TX", billboards: 50 },
  { name: "Market Street, San Francisco, CA", billboards: 75 },
  { name: "Beale Street, Memphis, TN", billboards: 45 },
  { name: "Fremont Street, Las Vegas, NV", billboards: "Numerous Digital Boards" },
  { name: "Interstate 405 (I-405), Los Angeles, CA", billboards: 140 },
  { name: "Interstate 5 (I-5), Seattle, WA", billboards: 100 },
  { name: "Downtown, Denver, CO", billboards: 90 },
  { name: "South Beach, Miami, FL", billboards: 85 },
  { name: "French Quarter, New Orleans, LA", billboards: 60 },
  { name: "Interstate 70 (I-70), Kansas City, MO", billboards: 95 },
  { name: "Union Square, San Francisco, CA", billboards: 50 },
  { name: "Downtown, Charlotte, NC", billboards: 55 },
  { name: "Downtown, Portland, OR", billboards: 40 },
  { name: "Downtown, Philadelphia, PA", billboards: 65 },
  { name: "Downtown, Boston, MA", billboards: 70 },
  { name: "Downtown, Phoenix, AZ", billboards: 75 },
  { name: "Downtown, Detroit, MI", billboards: 80 }
];


const Destinations = ({data}) => {
  const {locale} = useRouter()
  const [filterOption, setFilterOption] = useState("all");

  const filterOptions = [
    { label: "All", value: "all" },
    { label: "Europe", value: "europe" },
    { label: "Asia", value: "asia" },
    { label: "North America", value: "north_america" },
  ];
  return (
    <>
      {/* <div className="tabs__controls d-flex js-tabs-controls">
        {data?.countryData?.map((option) => (
          <div key={option?._id}>
            <button
              className={`tabs__button fw-500 text-15 px-30 py-15 rounded-4 js-tabs-button ${
                filterOption === option.value ? "is-tab-el-active" : ""
              }`}
              onClick={() => setFilterOption(option.name)}
            >
              {option.name}
            </button>
          </div>
          
        ))}
      </div> */}

      <div className="tabs__content pt-30 js-tabs-content">
        <div className="tabs__pane -tab-item-1 is-tab-el-active">
          <div className="row y-gap-20">
            {billboardLocations?.map((item) => (
              <div className="w-1/5 lg:w-1/4 md:w-1/3 sm:w-1/2" key={item.id}>
                <a href={'#'} className="d-block">
                  <div className="text-15 fw-500">{item?.name?.toUpperCase()}</div>
                  <div className="text-14 text-light-1">
                    {item?.billboards} Billboards Available
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Destinations;
