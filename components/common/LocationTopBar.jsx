import { useRouter } from "next/router";
import { useEffect } from "react";

const LocationTopBar = ({country,airport,brand}) => {
  const {locale} = useRouter()
  const changeLocation=(url)=>{
    location.assign(url)
  }
    
  function customizeAirport(data) {
    let val = data?.split("-")
    val = val?.map(el => {
        return el[0].toUpperCase() + el.slice(1, el.length).toLowerCase()
    });
    val = val?.join(" ")
    return val
}
  useEffect(()=>{
    
    
    
  },[])
  return (
    <section
      data-aos="fade"
      className="d-flex items-center py-15 border-top-light"
    >
      <div className="container">
        <div className="row y-gap-10 items-center justify-between">
          <div className="col-auto">
            <div className="row x-gap-10 y-gap-5 items-center text-14 text-light-1">
              <div className="col-auto cursor-pointer">
                <div onClick={()=>{changeLocation(`${locale!=='en'?'/'+locale:''}/${country}`)}}>{country && country[0].toUpperCase()+country.slice(1,country.length).toLowerCase()}</div>
              </div>
              {airport&&<div className="col-auto">
                <div>&gt;</div>
              </div>}
              {airport&&<div className="col-auto cursor-pointer">
                <div onClick={()=>{changeLocation(`${locale!=='en'?'/'+locale:''}/${country}/${airport}`)}}>{customizeAirport(airport)}</div>
              </div>}
              {brand&&<div className="col-auto">
                <div>&gt;</div>
              </div>}
              {brand&&<div className="col-auto">
                <div onClick={()=>{changeLocation(`${locale!=='en'?'/'+locale:''}/${country}/${airport||'brands'}/${brand}`)}} className="text-dark-1 cursor-pointer">{brand && brand[0].toUpperCase()+brand.slice(1,brand.length).toLowerCase()}</div>
              </div>}
            </div>
          </div>
          <div className="col-auto">
            <button onClick={()=>{changeLocation(`${locale!=='en'?'/'+locale:''}/${country}`)}} className="text-14 text-light-1">
              {airport && customizeAirport(airport) ||country} Tourism: Best of {country}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationTopBar;
