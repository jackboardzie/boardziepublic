import { useState } from "react"
import Search_form from "./Search_form"
import { useEffect } from "react"

export default function App({ locale }) {
  const [show_form, setShowForm] = useState(false)
  const [rph, removePlaceholder] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      showComp()
    }, [100])
  }, [])

  function showComp(e) {

    setShowForm(true)
    setTimeout(() => {
      removePlaceholder(false)
    }, 8500)
  }
  return (
    <div onMouseEnter={() => {
      showComp()
    }} className="relative h-[20rem] mb-32 lg:h-[10rem]">
      <div className="absolute w-full">
    
          <div className=" w-full  mx-auto gap-2 md:w-[38rem] lg:w-[57rem] flex flex-col md:flex-row bg-white -300 p-4 rounded-lg ">
            <div className="bg-white gap-2 md:w-[80%]">
              <input style={{border:"2px solid gray"}} placeholder="Search for Billboard Location (City, Country or State)" className="p-2 bg-gray-200 border-2 border-gray-400 h-10 rounded-lg "/>
              <div className="flex my-2"><input style={{border:"2px solid gray"}} placeholder="Minimum Price" className="p-2 bg-gray-200 border-2 border-solid border-gray-400 h-10 w-[49%] rounded-lg"/><input style={{border:"2px solid gray"}} placeholder="Maximum Price" className="p-2 bg-gray-200 !border-2 !border-gray-400 ml-2 h-10 w-[50%] rounded-lg "/></div>
            </div>
            <button className="px-2 md:w-[20%] bg-blue-800 text-white font-bold h-10 rounded-lg">Search Billboard</button>
          </div>
      </div>
      {/* <div className="absolute w-full "> */}
        {/* <div className="w-[19rem] mx-auto h-[19rem] md:w-[38rem] lg:w-[57rem] md:h-[10rem]">
          {show_form && <Search_form locale={locale} />
          }
        </div> */}
      {/* </div> */}
    </div>
  )
}