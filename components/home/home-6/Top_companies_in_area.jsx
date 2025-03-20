import React, { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
export default function Top_companies_in_area({ data,mode }) {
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
    const newUrl =locale_val+ '/'+numArr[st]+'/'+airport+'/'+val
    window.location.assign(newUrl)
  }
  return (

    <div className="companies grid grid-cols-1 md:grid-cols-2 gap-2 lg:grid-cols-3">
      {data?.map(el => {
        return <button key={el._id} onClick={() => { changeLocation(el.name) }} className="border-1 p-3 border-gray-700" style={{ display: 'flex', justifyContent: 'center', border: '1px solid gray', borderRadius: '4px' }}> <Image width={120} height={0} loading="lazy" src={`/img/companies/${el.name}.png`} alt={`${el.name} Billboard company logo`} style={{objectFit:'contain'}} className="mx-2" /></button>
      })}
    </div>
  )
}
