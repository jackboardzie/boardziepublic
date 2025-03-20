import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/router"

const GroupData =({data,mode})=>{
  const router = useRouter()
  const {locales,locale} = useRouter()
  function changeLocation(val) {
    const currentUrl = window.location.href;
    const url = new URL(currentUrl);
    let numArr = url.pathname.split('/')
    let st = 1
    if(locales.includes(numArr[1])){
       st =  2;
    }
    
    let airport = numArr[st+1]
    if(locales.includes(numArr[st])){
      st=st+1
    }
    if(mode==='country'){
      airport = 'brands'
    } 
    let locale_val = locale === 'en'?'':'/'+locale
    const newUrl = locale_val+'/'+numArr[st]+'/'+airport+'/'+val
    location.assign(newUrl)
  }
  function customizeAirport(data) {
    let val = data?.split("-")
    val = val?.map(el => {
        return el[0].toUpperCase() + el.slice(1, el.length).toLowerCase()
    });
    val = val?.join(" ")
    return val
}

    return (
<div className="container">
              <div className="border-1 grid-cols-1 grid md:grid-cols-2 lg:grid-cols-3 rounded-lg p-2  gap-2 border-gray-200" >
              
                {data && data.length>0 && data.map((el) => {
                  return <button onClick={()=>{changeLocation(el.name)}} className="button -outline-blue-1 px-30 h-50 text-blue-1">{customizeAirport(el.name)} <div className="icon-arrow-top-right ml-15" /></button>
                })}
              </div>
            </div>
    )
}
export default GroupData