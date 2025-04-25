"use client"
import { useContext, useEffect, useState } from "react"
import userContex from "../../components/context/userContex"
import { useRouter } from "next/router"
import CheckAuth from "../../components/common/CheckAuth"
import Link from "next/link"
import { useAuth } from "@/components/context/AuthContext"
import { useAnnounceOnline } from "@/hooks/useAnnounceOnline"
const Dashboard = ({ children }) => {
   const i = useContext(userContex)
   const { user } = useAuth()
   const [showOther, handleData] = useState(false)
   const [loading, setLoading] = useState(true)
   const [isLooged, setIsLooged] = useState(true)
   const router = useRouter()
   useAnnounceOnline()

   async function CheckAuthen() {
      if (!user) {
         router.push("/")
      }
   }
   useEffect(() => {
      CheckAuthen()
   }, [user])
   return (
      <>
         {children}
      </>
   )
}

export default Dashboard