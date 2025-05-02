
import Link from "next/link"
import axios from "axios"
import {useContext, useState} from "react"
import ArticleModal from "../../../../components/common/ArticleModal"
import TableModal from "../../../../components/common/TableModal"
import { useEffect } from "react"
import userContex from "../../../../components/context/userContex"
// import {Pagination} from "antd"
const limit = 30
const App = () => {
    const i = useContext(userContex)
    const [data,setData]= useState([])
    const [modalData,setModalData]= useState({})
    const [isOpen,setIsOpen]= useState(false)
    const [pagesNum,setPagesNum]= useState(0)
    const [pageNow,setPageNow]= useState(1)
    function properDate(iso){
        let date = new Date(iso)
        return `${date.getDate()}-${date.getMonth()}-${date.getFullYear()}`
    }
    useEffect(()=>{
        fetchData(pageNow)
    },[pageNow])
    async function fetchData(pageNum=1){
        try{
        const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/contact/fetch?limit=${limit}&page=${pageNum}`
        let authorization = localStorage.getItem('authorization')
        let res = await axios.get(url,{headers:{authorization}})
        res = res.data
        
        setData(res.data)
        setPagesNum(((res.totalCount)/limit))
        }catch(err){
            
        }
    }
    async function showData(el){
        setModalData(el)
        setIsOpen(true)
        const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/contact/read/${el?._id}`
        let authorization = localStorage.getItem('authorization')
        let res = await axios.get(url,{headers:{authorization}})
        let prevElem = {...el}
        el.read = true
        data[prevElem]=el
        setData(data)

        await i.checkIsRead()
    }
    useEffect(()=>{
fetchData()
    },[])
    return (
        <div className='mx-auto mt-10 w-full dispo'>
            <TableModal el={modalData} open={isOpen} setOpen={setIsOpen}/>
            <div className="card   ">
                <div className='card-header rounded-t-lg  flex justify-between'>
                    <h1 className=''>
                        Messages
                    </h1>
                    <div className='flex'>

                        {/* <Link href="/dashboard/categories/create"><img src="/assets/icons/add-plus-circle.svg" className='w-12 cursor-pointer p-2' alt="" /></Link> */}
                        {/* <div className='group relative'>
                            <i className='icon-menu'></i>
                            <div className='group-hover:flex flex-col z-50 -left-28 bg-white hidden p-2 absolute rounded-lg'>
                            </div>
                        </div> */}
                    </div>
                </div>
                <div className='card-body overflow-hidden lg:min-w-[61vw]'>
                    <table class="w-full border bg-white">
                        <thead>
                            <tr class="bg-gray-200">
                                <th class="border p-2">Date</th>
                                <th class="border p-2">Name</th>
                                <th class="border p-2">Subject</th>
                                {/* <th class="border p-2">Column 4</th> */}
                            </tr>
                        </thead>
                        <tbody className="overflow-hidden">
                            {data?.map((el)=>{
                                return <tr onClick={()=>{showData(el)}} className={`cursor-pointer ${!(el?.read) && 'font-bold'}`}>
                                <td class="border p-2">{properDate(el?.createdAt)}</td>
                                <td class="border p-2">{el?.name}</td>
                                <td class="border p-2 truncate max-w-[60%] ">{el?.subject}</td>
                                {/* <td class="border p-2">Data 4</td> */}
                            </tr>
                            })}
                        </tbody>
                    </table>
                    {data?.length==0&&<div className="mx-auto text-center text-xl py-32">Nice😊 You have a Clean Inbox!</div>}
                </div>
                {/* {pagesNum>0&&<div className='flex justify-end my-5'><Pagination onChange={(dt)=>{setPageNow(dt)}} showSizeChanger={false} defaultCurrent={1} total={pagesNum*10} /></div>} */}
            </div>
        </div>
    )
}
export default App