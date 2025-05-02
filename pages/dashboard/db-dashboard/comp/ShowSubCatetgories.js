import React, { useContext, useEffect, useState } from 'react'
import userContex from '../../../../components/context/userContex'
import ArticleModal from "../../../../components/common/ArticleModal"
import axios from 'axios'

// import Cookies from 'js-cookie'
export default function ShowSubCatetgories({elem,index,editC2,setEditC2,quizData,parentId}) {
    const i =useContext(userContex)
    let cos = elem && elem['name']
    const [Index2,setIndex2]=useState()
    const [isIt,setIsIt] = useState(false)
    const [subCateg,setSubCateg]=useState(cos)
    // const [categ, setCateg] = useState(cos)
    
    const handleInputBlur = () => {
        setSubCateg(cos)
        setIsIt(false)

    };
    useEffect(() => {
    
        handleDivClickSub(Index2, false)
    }, [Index2])
    const handleDivClickSub = (index, k = false,) => {
        if (k) {
            setIndex2(index)
        }
        else if (index === Index2*1) {
            setEditC2(true);
            setIsIt(true)
        } else {
            setIsIt(false)
        }
    };
    const setSubCategory=async(e)=>{
        if (e.key === 'Enter') {
            const res = await i.Confirm(`Do you want to Update ${cos} to ${subCateg}`)
            if (res) {
                try {
                    let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/subcategory/update/${elem._id}`
                    let data = {
                        name: subCateg
                    }
                    let authorization = localStorage.getItem('authorization')
                    let res = await axios.patch(url, data, { headers: { authorization: authorization } })
                    if (res.data.status === 'success') {
                        i.showAlert(`${cos} Updated To ${subCateg} Succesfully!`)
                        cos = subCateg
                        setSubCateg(cos)
                        // getRC()
                    }
                } catch (err) {
                    
                    try {
                        if (err.response.data.status === 'fail') {
                            i.showAlert(err.response.data.message, true)
                        }
                    } catch (err) {
                        i.showAlert('Internal Server Occured', true)
                    }
                }
            }
            // setCosHtml(cos)
            setIsIt(false)


        }
    }
    return (
        <div key={elem?._id} className='w-full flex card py-2 px-5 justify-between rounded-lg my-2 bg-gray-100'>
            {editC2 && isIt  && <input
                className='mainInput text-left col-span-4 '
                type="text"
                name="category"
                value={subCateg}
                onChange={(e) => { setSubCateg(e.target.value) }}
                onKeyUp={(e) => { setSubCategory(e) }}
                onBlur={handleInputBlur}
                autoFocus
            />}
            {/* onClick={(e) => { handleDivClickSub(index, true) }} */}
            {!(isIt) && <div  name={index} className={`font-semibold flex col-span-8 items-center text-lg justify-between py-2 px-4`}> <div><span className='mr-2'>{index + 1}.</span><span >{elem?.name}</span></div> <div className='group order-2 md:order-4 py-0 relative flex col-span-4'>
                <div className='m-auto'><ArticleModal elem={elem} parentId={parentId} branch={''}/></div>
            </div></div>}
            {/* <div className={`font-semibold mb-4 col-span-3 items-center text-lg`}><span className='mr-2'></span><span dangerouslySetInnerHTML={{ __html: elem.name }}></span></div> */}
            {/* <div className={`font-semibold mb-4 col-span-1  items-center text-lg`}><span className='mr-2'></span><span className='cursor-pointer p-2 rounded-lg hover:bg-gray-200' >{subCategCount + '-Sub'}</span></div> */}
            {/* <div className={`font-semibold mb-4 col-span-1  items-center text-lg`}><span className='mr-2'></span><span className='cursor-pointer p-2 rounded-lg hover:bg-gray-200' dangerouslySetInnerHTML={{ __html: elem['questionCount'] + '-Q' }}></span></div> */}
            <div className='group py-0 relative col-span-4'>
                {/* <div className='blueBtn px-1 bg-yellow-500 hover:bg-yellow-600 mt-0 mb-2 text-center' onClick={(e) => { handleDivClick(ind, 's', true) }}>Add SubCategory</div> */}
                {/* <div className='blueBtn px-1 bg-green-500 hover:bg-green-600 ml-2 mt-0 mb-2 text-center'>View SubCategories</div> */}
                {/* <button data-dropdown-toggle="dropdown" className="text-white flex focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-4 py-1 text-center  items-center " type="button"> <img width='25px' src="/assets/icons/menu-vertical.svg" alt="" /></button>
                <div className="z-10 group-hover:flex hidden absolute bg-white -translate-x-[80%] divide-y divide-gray-100 rounded-lg shadow w-44">
                <ul className="py-2 text-sm  dark:text-gray-200 w-full" aria-labelledby="dropdownDefaultButton">
                <li className='cursor-pointer'><a href={`/dashboard/question/update/${elem._id}`} className="flex px-4 mx-2 hover:font-bold py-2 rounded-lg text-blue-500 font-semibold hover:bg-gray-100"><img className='w-5' src="/assets/icons/pencil.svg" alt="" /> Update</a></li>
                </ul>
            </div> */}
            </div>
        </div>
    )
}
