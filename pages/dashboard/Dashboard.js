import { useContext, useEffect, useState } from "react"
import userContex from "../../components/context/userContex"
import { useRouter } from "next/router"
import CheckAuth from "../../components/common/CheckAuth"
import Link from "next/link"
const Dashboard = ({ children }) => {
   const i = useContext(userContex)
   const [showOther, handleData] = useState(false)
   const [loading, setLoading] = useState(true)
   const [isLooged, setIsLooged] = useState(true)
   const router = useRouter()
   
   async function CheckAuthen() {
      if (!isLooged) {
         router.push("/others-pages/login")
      }
   }
   useEffect(() => {
      CheckAuthen()
   }, [isLooged])
   return (
      <>
         <CheckAuth setLoading={setLoading} setLoggedFunc={setIsLooged} handleData={handleData} />
         {!loading && <div>
            {children}
         </div>
         }
         {(loading || !isLooged) && <div>
            <div className="dispo my-20">Your Session has been expired <Link className="text-blue-500 ml-2" href={`/others-pages/login`}> Log In Again</Link></div>
         </div>
         }</>
   )
}

export default Dashboard