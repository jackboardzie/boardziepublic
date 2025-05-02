import Link from "next/link";
import { useState } from "react";
import React from "react";
import { useRouter } from "next/router";
import { useEffect, useReducer } from "react";
// import { Pagination } from "antd";
import axios from "axios";
let usa_data = [
  { name: "Times Square, New York" },
  { name: "Sunset Boulevard, Los Angeles" },
  { name: "Las Vegas Strip, Nevada" },
  { name: "Chicago O'Hare International Airport, Illinois" },
  { name: "Hollywood Boulevard, Los Angeles" },
  { name: "Dallas-Fort Worth Metroplex, Texas" },
  { name: "Miami Beach, Florida" },
  { name: "Downtown Atlanta, Georgia" },
  { name: "Union Square, San Francisco" },
  { name: "Broadway, Nashville" },
  { name: "Downtown Houston, Texas" },
  { name: "The Magnificent Mile, Chicago" },
  { name: "Orlando Theme Park Area, Florida" },
  { name: "Phoenix Sky Harbor Airport, Arizona" },
  { name: "Lincoln Tunnel, New Jersey" },
  { name: "Santa Monica Boulevard, California" },
  { name: "Denver International Airport, Colorado" },
  { name: "Boston Logan International Airport, Massachusetts" },
  { name: "Detroit Metro Airport, Michigan" },
  { name: "Interstate 10, Louisiana" },
  { name: "San Diego Freeway, California" },
  { name: "Portland Downtown, Oregon" },
  { name: "San Antonio Riverwalk, Texas" },
  { name: "Seattle Downtown, Washington" },
  { name: "Philadelphia Downtown, Pennsylvania" },
  { name: "St. Louis Gateway Arch Area, Missouri" },
  { name: "Minneapolis Downtown, Minnesota" },
  { name: "Charlotte Downtown, North Carolina" },
  { name: "Indianapolis Motor Speedway, Indiana" },
  { name: "Memphis Beale Street, Tennessee" },
  { name: "Cleveland Downtown, Ohio" },
  { name: "Kansas City Power & Light District, Missouri" },
  { name: "Salt Lake City Downtown, Utah" },
  { name: "Cincinnati Downtown, Ohio" },
  { name: "Milwaukee Downtown, Wisconsin" }
];

const Surroundings = ({ result, mode, countryName }) => {
  const [arr, setArr] = useState(usa_data);
  const { locale } = useRouter();
  const [pagesNum, setPagesNum] = useState();
  const [pageNow, setPageNow] = useState(1);
  useEffect(() => {}, []);
  async function getNextData() {
    try {
      let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getRandom?limit=${
        process.env.NEXT_PUBLIC_PERPAGE
      }&page=${pageNow}${countryName ? "&countryName=" + countryName : ""}${
        mode === "location" ? "&branch=country" : ""
      }`;
      let res = await axios.get(url);

      res = res.data;
      let totalVal =
        res?.totalVal / (process.env.NEXT_PUBLIC_PERPAGE * 1 || 100);
      setPagesNum(totalVal);
      setArr(res.data);
    } catch (err) {}
  }
  function range(start, end, step = 1) {
    const result = [];
    for (let i = start; i < end; i += step) {
      result.push(i);
    }
    return result;
  }
  // useEffect(() => {
  //   getNextData();
  // }, [pageNow]);
  function customizeAirport(data) {
    let val = data?.split("-");
    val = val?.map((el) => {
      return el && el[0].toUpperCase() + el.slice(1, el.length).toLowerCase();
    });
    val = val?.join(" ");
    return val;
  }

  return (
    <>
      {arr?.map((item) => (
        <a
          locale={locale}
          href={``}
          className="col-lg-4 col-md-6 cursor-pointer hover:text-blue-500 "
          key={item.id}
        >
          <div className="mb-2" key={item.id}>
            <div className="d-flex items-center mb-2">
              <i className="icon-nearby text-20 mr-10"></i>
              <div className="text-16 fw-500 truncate">
                {customizeAirport(item?.name)}{" "}
                {item?.countries?.name?.toUpperCase()}
              </div>
            </div>
          </div>
        </a>
      ))}
      <div className="flex justify-end">
        <div
          onClick={() => {
            pageNow > 1 && setPageNow(pageNow - 1);
          }}
          className={`border-2 py-2 cursor-pointer text-[12px] ${
            pageNow > 1 ? "cursor-pointer" : "cursor-not-allowed"
          } focus:border-blue-300 border-gray-300 hover:border-blue-500 px-3 m-2 rounded-md `}
        >
          &lt;
        </div>
        {/* {pagesNum>0&&range(1,pagesNum+1).map((el,index)=>{ */}
        {/* return <div onClick={()=>{setPageNow(el)}} className={`border-2 py-2 cursor-pointer text-[12px] ${pageNow===index+1?'border-blue-300':'border-gray-300'} hover:border-blue-500 px-3 m-2 rounded-md `}>{el}</div> */}
        {/* })} */}

        <div
          className={`border-2 py-2 cursor-pointer text-[12px] focus:border-blue-300 border-gray-300 hover:border-blue-500 px-3 m-2 rounded-md `}
        >
          {pageNow}
        </div>
        <div
          onClick={() => {
            pageNow < pagesNum && setPageNow(pageNow + 1);
          }}
          className={`border-2 py-2 ${
            pageNow < pagesNum ? "cursor-pointer" : "cursor-not-allowed"
          } text-[12px] focus:border-blue-300 border-gray-300 hover:border-blue-500 px-3 m-2 rounded-md `}
        >
          &gt;
        </div>
        {/* {pagesNum>0&&<div className='flex justify-end my-5'><Pagination onChange={(el)=>{setPageNow(el)}} showSizeChanger={false} defaultCurrent={1} total={pagesNum*10} /></div>} */}
      </div>
    </>
  );
};

export default Surroundings;
