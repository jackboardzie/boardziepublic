import React, { useContext, useEffect, useState } from 'react'
// import Dropdown from '../../subcomponents/Dropdown'
import axios from 'axios'
import userContex from '../../../components/context/userContex'
import Link from "next/link"
// import {Pagination} from "antd"
import ShowCategories from './comp/ShowCategories'
import SeoModal from "../../../components/common/SeoModal"
// import GetQuizes from './GetQuizes'
export default function Categories() {
    const i = useContext(userContex)
    const [labelFor, setLabelFor] = useState('airport')
    const [quizData, setQuizData] = useState([])
    const [findVAl, setfindVAl] = useState("")
    const [inputFindMode, setInputFindMode] = useState(1)
    const [editC, setEditC] = useState(false)
    const [Index, setIndex] = useState(false)
    const [isCase, setIsCase] = useState(false)
    const [sortBy, setSortBy] = useState('name')
    const [categStatus, setCategStatus] = useState(null)
    const [statsData, setStatsData] = useState({})
    const [branchName, setBranchName] = useState('city')
    const [pagesNum, setPagesNum] = useState(0)
    const [pageNow,setPageNow] = useState(1)
    const [defaultPara,setDefaultPara]=useState(null)


    useEffect(() => {
        findQuestion()
    }, [inputFindMode])
    
    useEffect(() => {
        setPageNow(1)
        findQuestion()
    }, [branchName])
    useEffect(() => {
        findQuestion()
    }, [pageNow])
    useEffect(() => {
        fetchDefaultPara()
    }, [labelFor])

    
    async function findQuestion(e) {
        checkStats()
        try {
            if (!e) {
                e = {
                    target: {
                        value: findVAl
                    }
                }
            }
            setfindVAl(e.target.value)
            let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/startsWith?mode=seo&searchTerm=${e.target.value}&page=${pageNow||1}&branch=${branchName}`
            let result = await axios.get(url)
            setPagesNum(Math.ceil(result.data.totalCount/20))
            for (let n in result?.data?.result) {
                var regex = new RegExp(e.target.value, "gi");
                result.data.result[n].name = result.data.result[n]['name'].replace(regex, "<span class='highlighted'>$&</span>");
            }
            setQuizData([])
            setTimeout(() => {
                setQuizData(result.data.result)
            }, 10);
        } catch (err) {
            
            !err.response ? i.showAlert('Internal Server Error Occured!', true) : i.showAlert(err.response.data.message, true)
        }
    }
    async function checkStats() {
        try{
        let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getStats`
        let res = await axios(url)
        let data = res.data
        
        let subject=null
        let l = 0
        setStatsData(data)
        }catch(err){
            
            i.showAlert('An Internal Server Error is Occured!\n Reloading Page After 5s',true)
            setTimeout(()=>{
                window.location.reload()
            },5000)
        }
    }
    useEffect(()=>{
    fetchDefaultPara()
    },[])
async function fetchDefaultPara(){
    try{
        let url =  `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/head/getDefaultHead?type=default&for=${labelFor}`
        let res = await axios.get(url)
        res=res.data
        setDefaultPara((res?.data || ''))
        
    }catch(err){
        console.log(err)
    }
}




    return (
        <div className='mx-auto mt-10 w-full dispo'>
            <div className="card   ">
                <div className='card-header rounded-t-lg  flex justify-between'>
                    <h2 className=''>
                        Manage Articles
                    </h2>
                    <div className='flex'>

                        {/* <Link href="#"><img src="/assets/icons/add-plus-circle.svg" className='w-12 cursor-pointer p-2' alt="" /></Link> */}
                        <div className='group relative'>
                            {/* <img src="/assets/icons/sort.svg" className='w-12 p-2' alt="" /> */}
                            <i className='icon-menu'></i>
                            <div className='group-hover:flex flex-col z-50 -left-28 bg-white hidden p-2 absolute rounded-lg'>
                                <SeoModal main={true} branch={'para'} elem={defaultPara} setLabelFor={setLabelFor} labelFor={labelFor}/>
                                {/* <div className='font-semibold border-gray-200 hover:text-blue-500 min-w-max pb-1 cursor-pointer'>Edit Default Para</div> */}
                                {/* <div className='font-semibold border-gray-200 text-blue-500 pb-1'>Sort :</div>

                                <div onClick={() => { changeSortingOrder('name') }} className='block min-w-max px-4 mx-2 hover:font-bold py-2 -full rounded-lg text-blue-500 font-semibold hover:bg-gray-100'>By Name</div>
                                <div onClick={() => { changeSortingOrder('updatedAt') }} className='block px-4 mx-2 min-w-max hover:font-bold py-2 -full rounded-lg text-blue-500 font-semibold hover:bg-gray-100'>By Order</div> */}
                            </div>
                        </div>
                        {/* <Dropdown heading={['eci', '#']} options={[['Create Category', '/dashboard/categories/create'], ['Manage Quiz', '/dashboard/quiz/manage'], ['View All Quiz', '/dashboard/quiz/viewlAll']]} /> */}
                    </div>
                </div>
                <div className='card-body lg:min-w-[61vw]'>
                    <div className="firstSection  py-6">
                        <div className=' flex  md:justify-start  flex-wrap items-center py-2 '>
                            <div onClick={() => { setBranchName('country') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500'>Country({statsData.country})</div>
                            <div onClick={() => { setBranchName('city') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500'>Locations({statsData.city})</div>
                            <div onClick={() => { setBranchName('brand') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500' >Brands({statsData.brand})</div>
                            <div onClick={() => { setBranchName('company') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500'>Companies({statsData.company})</div>
                            <div onClick={() => { setBranchName('group') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500'>Groups({statsData?.group})</div>
                            <div onClick={() => { setBranchName('underage') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500'>Underage({statsData?.underage})</div>
                            {/* <div onClick={() => { setCategStatus('trash') }} className='font-semibold cursor-pointer px-2 border-r-2 border-blue-500'>Trash({trashNo})</div> */}
                            {/* <div onClick={() => { setCategSelect('subcategory') }} className={`blueBtn  rounded-l-none ${categSelect === 'subcategory' ? '' : 'bg-blue-100 hover:text-white text-blue-500'}`}>Trash</div> */}
                        </div>
                        <div className="searchbar flex">

                            <div className='flex w-full relative'>
                                <input value={findVAl} onChange={(e) => { setPageNow(1)
                                    findQuestion(e) }} type="text" placeholder={`Search For Your Category or SubCategory`} className='mainInput text-start pr-14 w-full' />
                               
                            </div>
                        </div>
                    </div>

                    <div className='w-full mt-14 min-h-[50px] relative'>
                        <div className=' w-[100%] bg-white overflow-auto'>{quizData?.length > 0 && quizData?.map((elem, ind) => {
                            return elem && <ShowCategories key={elem?._id} getRC={findQuestion} branch={branchName} Index={Index} setIndex={setIndex} setEditC={setEditC} editC={editC} ind={ind} elem={elem} />
                        })}{quizData?.length === 0 && <div className='my-5'>
                            <div className='text-xl font-semibold py-5 text-center'>Categories Not Found <Link className='text-blue-500' href='/dashboard/categories/create' >Create One</Link> </div>
                        </div>}
                        </div>
                    </div>
                    {/* {pagesNum>0&&<div className='flex justify-end my-5'><Pagination onChange={(dt)=>{setPageNow(dt)}} showSizeChanger={false} defaultCurrent={1} total={pagesNum*10} /></div>} */}
                </div>
            </div>
        </div>
    )
}
