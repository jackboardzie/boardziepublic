// import React, { useContext, useEffect, useState } from 'react'
// import ArticleModal from "../../../../components/common/ArticleModal"
// import userContex from '../../../../components/context/userContex'
// import axios from 'axios'
// import Selector from './Selector'
// // import htmlToText from 'html-to-text';
// import { Select } from 'antd'
// // import Cookies from 'js-cookie'
// import ShowSubCatetgories from './ShowSubCatetgories'
// import Link from 'next/link'
// export default function ShowCategories({ branch, elem, ind, editC, setEditC, getRC, setIndex, Index,CreateDoc }) {
//     // s = create Sub category , ss = show subcategories , e = edit category 
//     const i = useContext(userContex)
//     const [scText, setScText] = useState("")
//     let cos = htmlToText(elem?.name && elem['name'])
//     const [mode, setMode] = useState("si")
//     let [subCategCount, setSubCategCount] = useState(elem && elem["subcategoryCount"])
//     let [cosHtml, setCosHtml] = useState(elem && elem['name'])
//     const [categ, setCateg] = useState(cos)
//     const [letIndo, setletIndo] = useState(ind)
//     const [editSc, setEditSc] = useState(true)
//     const [isIt, setIsIt] = useState(false)
//     const [editC2, setEditC2] = useState(false)
//     const [quizData, setQuizData] = useState([])
//     const [logData, setLogData] = useState([])
//     const [showDropDown, setSDD] = useState(false)
//     const [subBranch, setSubBranch] = useState('brands')
//     const [selectedBrand, setSelectedBrand] = useState("")

//     const handleDivClick = (index, modes, k = false,) => {
//         setSDD(false)
//         if (k) {
//             setIndex(ind)
//         }
//         if (letIndo * 1 === index) {
//             if (modes) {
//                 setMode(modes)
//             }
//             if (modes == 'ss') {
//                 getSC()
//             } else if (modes == 'l') {
//                 getLogs()
//             }
//             setEditC(true);
//             setIsIt(true)
//         } else {
//             setMode('si');
//             setIsIt(false)
//         }
//     };
    
//     async function getLogs() {

//         try {
//             let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/logs/getLogs`
//             let authorization = localStorage.getiTEM('authorization')
//             let data = {
//                 ids: elem?._id
//             }
//             let result = await axios.post(url, data, { headers: { authorization: authorization } })
//             setLogData(result.data.data)
//         } catch (err) {
//             !err.response ? i.showAlert('Internal Server Error Occured!', true) : i.showAlert(err.response.data.message, true)
//         }
//     }
//     const handleInputBlur = () => {
//         setCateg(cos)
//         setIsIt(false)

//     };
//     useEffect(() => {
//         handleDivClick(Index, mode)

//     }, [Index])

//     async function getSC() {
//         try {
//             let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/subcategory/startswith?category=${elem?._id}`
//             let res = await axios.get(url)
//             setQuizData(res.data.data)
//         } catch (err) {
//             !err.response ? i.showAlert('Internal Server Error Occured', true) : i.showAlert(err.response.data.message, true)
//         }
//     }
//     async function delQuestion(id, index, perma = false) {

//         let val = await i.Confirm('Are You Sure You Want To Delete Category?')
//         if (val) {
//             try {
//                 let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/category/${perma ? 'delete' : 'trash'}/${id}`

//                 const authorization = localStorage.getItem('authorization')
//                 const config = {
//                     headers: {
//                         'Content-Type': 'application/json',
//                         authorization: authorization,
//                     },
//                 };
//                 let result = await axios.delete(url, config)
//                 if (result.data.status === 'success') {
//                     perma ? i.showAlert("Deleted Permanently") : i.showAlert('Moved To Trash')
//                     let Arr = quizData
//                     Arr.splice(index, 1)
//                     setQuizData([])
//                     setTimeout(() => {
//                         setQuizData(Arr)
//                     }, 100);
//                 }
//                 getRC()
//             } catch (err) {
//                 if (err.response && err.response.data.status === 'fail') {
//                     i.showAlert(err.response.data.message, true)
//                 } else {
//                     i.showAlert('Internal Server occured', true)
//                 }
//             }
//         }
//     }

//     async function setCategory(e) {
//         if (e.key === 'Enter') {
//             const res = await i.Confirm(`Do you want to Update ${cos} to ${categ}`)
//             if (res) {
//                 try {
//                     let vari;
//                     let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/category/updateName/${e.target.getAttribute('name') === 'category' ? cos : elem.name}`
//                     let data = {
//                         name: categ
//                     }
//                     let authorization = localStorage.getItem('authorization')
//                     let res = await axios.patch(url, data, { headers: { authorization: authorization } })
//                     if (res.data.status === 'success') {
//                         i.showAlert(`${cos} Updated To ${categ} Succesfully!`)
//                         cos = categ
//                         getRC()
//                     }
//                 } catch (err) {
//                     if (!err.response) {
//                         i.showAlert('Internal Server Error Occured', true)
//                     } else {
//                         i.showAlert(err.response.data.message, true)
//                     }
//                 }
//             }
//             setCosHtml(cos)
//             setIsIt(false)

//         }
//     }
//     function htmlToText(html) {
//         // const plainText = htmlToText.fromString(html, {
//         //     wordwrap: 130 // Adjust the word wrap length as needed
//         //   });
//         var plainText = html?.replace(/<[^>]+>/g, '');
//         return plainText
//     }
//     async function createSubcategory() {
//         try {
//             let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/subcategory/create`
//             let data = {
//                 name: scText,
//                 category: elem?._id
//             }
//             let authorization = localStorage.getItem('authorization')
//             let res = await axios.post(url, data, { headers: { authorization: authorization } })
//             i.showAlert('Sub-Category Created Succesfully')
//             setSubCategCount(subCategCount * 1 + 1)
//             getSC()
//             setScText("")
//         } catch (err) {
//             if (!err.response) {
//                 i.showAlert("Internal Server Error Occured!", true)
//             } else {
//                 i.showAlert(err.response.data.message, true)
//             }
//         }

//     }
//     function getTextFromHtml(htmlString) {
//         const parser = new DOMParser();
//         const doc = parser.parseFromString(htmlString, 'text/html');
//         const text = doc.body.textContent;
//         return text
//     }
//     async function changeStatus(status) {
//         try {
//             let body = {}
//             body.status = status
//             let authorization = localStorage.getItem('authorization')
//             let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/category/update/${elem?._id}`
//             let res = await axios.patch(url, body, { headers: { authorization } })
//             i.showAlert(`Make Status ${status}`)
//             getRC()
//         } catch (err) {
//             if (!err.response) {
//                 i.showAlert("Internal Server Error Occured!", true)
//             } else {
//                 i.showAlert(err.response.data.message, true)
//             }
//         }
//     }
//     function handleChange(e) {
//         setSubBranch(e)
//     }
 
//     async function AddBrands(e,brandId, branchName, parentId, Bname = branch) {
//         e.preventDefault()
//         try {
//             let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/addToCity/${parentId}`
//             let body = {
//                 brandId: brandId,
//                 brandbranch: branchName,
//                 mode: 'add',
//                 branch: Bname,
//             }
//             let res = await axios.post(url, body)
//             res = res.data
//             i.showAlert(`Updated Successfully`)
//             getRC()

//         } catch (err) {
//             console.log(err)
            
//         }
//     }

//     return (
//         <div key={elem?._id} className='grid grid-cols-12 card py-5 px-5 justify-between rounded-lg my-2 bg-gray-100'>
//             {editC && isIt && mode === 'e' && <input
//                 className='mainInput text-left col-span-5 '
//                 type="text"
//                 name="category"
//                 value={categ}
//                 onChange={(e) => { setCateg(e.target.value) }}
//                 onKeyUp={(e) => { setCategory(e) }}
//                 onBlur={handleInputBlur}
//                 autoFocus
//             />}
//             {/* onClick={(e) => { handleDivClick(ind, 'e', true) }} */}
//             {!(isIt && mode === 'e') && <div name={ind} title={htmlToText(cosHtml)+(elem?.country && elem?.country[0]? '/'+elem?.country[0]?.name:'')} className={`font-semibold truncate order-1 mb-3 my-2 col-span-8 md:col-span-2 items-center text-lg`}> <span className='mr-2'>{ind + 1}.</span><span dangerouslySetInnerHTML={{ __html: `${cosHtml}${elem?.country && elem?.country[0] ?"/"+elem?.country[0]?.name:""}` }}></span></div>}
//             {elem?.brands && elem?.companies && <div className={`font-semibold mb-4 order-3 md:order-2 col-span-6 md:col-span-2 flex items-center text-lg`}><span className='mr-2'></span><button className='cursor-pointer p-2 rounded-lg hover:bg-gray-200' onClick={(e) => { handleDivClick(ind, 'ss', true) }}>{elem?.brands.length + '-Brands'}</button></div>}
//             {elem?.brands && elem?.companies && <div className={`font-semibold mb-4 order-4 md:order-3 col-span-6 md:col-span-2 flex items-center text-lg`}><span className='mr-2'></span><button onClick={(e) => { handleDivClick(ind, 'sc', true) }} className='cursor-pointer p-2 rounded-lg hover:bg-gray-200' dangerouslySetInnerHTML={{ __html: elem?.companies?.length + '-Agencies' }}></button></div>}
//             {elem?.brands && elem?.companies && elem?.groups && <div className={`font-semibold mb-4 order-4 md:order-3 col-span-6 md:col-span-2 flex items-center text-lg`}><span className='mr-2'></span><button onClick={(e) => { handleDivClick(ind, 'sg', true) }} className='cursor-pointer p-2 rounded-lg hover:bg-gray-200' dangerouslySetInnerHTML={{ __html: elem?.groups?.length + '-Groups' }}></button></div>}
//             {elem?.brands && elem?.companies && elem?.groups && <div className={`font-semibold mb-4 order-4 md:order-3 col-span-6 md:col-span-2 flex items-center text-lg`}><span className='mr-2'></span><button onClick={(e) => { handleDivClick(ind, 'su', true) }} className='cursor-pointer p-2 rounded-lg hover:bg-gray-200' dangerouslySetInnerHTML={{ __html: (elem?.underage?.length || 0) + '-Underages' }}></button></div>}
//             {elem?.brands && elem?.companies && elem?.groups && <div className={`font-semibold mb-4 order-4 md:order-3 md:ml-2 col-span-12 md:col-span-1 flex items-center text-lg`}><span className='mr-2'></span><button onClick={(e) => { handleDivClick(ind, mode=='s'?' ':'s', true) }} className='cursor-pointer p-2 rounded-lg hover:bg-gray-200'> <img src={`/img/${mode=='s'?'minus':'plus'}-ico.svg`} className='w-6' alt="" /></button></div>}
//             <div className='group order-2 md:order-4 py-0 relative flex col-span-4 md:col-span-1'>
//                 <div className='m-auto'><ArticleModal elem={elem} branch={branch} /></div>
//             </div>
//             {/* <div className='blueBtn px-1 bg-yellow-500 hover:bg-yellow-600 mt-0 mb-2 text-center' onClick={(e) => { handleDivClick(ind, 's', true) }}><span className='plus'></span> SubCategory</div> */}
//             {/* <div className='blueBtn px-1 bg-green-500 hover:bg-green-600 ml-2 mt-0 mb-2 text-center' onClick={(e) => { handleDivClick(ind, 'ss', true) }}>View </div> */}
//             {/* <div className='group relative'>
//                     <img src="/assets/icons/menu-vertical.svg" onBlur={() => { setSDD(false) }} onClick={() => { setSDD(!showDropDown) }} className='w-8 cursor-pointer' alt="" />
//                     <div className={`${showDropDown ? 'flex' : 'hidden'} flex-col z-50 right-[20px] -top-[10px] bg-white p-2 absolute rounded-lg`}>
//                         {(elem.status === 'active' || elem.status === 'inactive') && <div onClick={() => { changeStatus(elem.status === 'active' ? 'inactive' : 'active') }} className='block cursor-pointer px-4 mx-2 min-w-max hover:font-bold py-2 -full rounded-lg text-blue-500 font-semibold hover:bg-gray-100'>Make {elem.status === 'active' ? 'InActive' : 'Active'}</div>}
//                         {elem.status === 'trash' && <div className='px-4 mx-2 min-w-max hover:font-bold py-2 -full rounded-lg text-blue-500 font-semibold hover:bg-gray-100 flex items-center ml-2' onClick={() => { changeStatus('active') }}> Restore</div>}
//                         {i.User && i.User.role === 'superadmin' && <div className='px-4 mx-2 min-w-max hover:font-bold py-2 -full rounded-lg text-blue-500 font-semibold hover:bg-gray-100 flex items-center ml-2' onClick={(e) => { handleDivClick(ind, 'l', true) }}> Show Logs</div>}
//                         <li className='cursor-pointer list-none' onClick={() => { delQuestion(elem._id, ind, elem.status === 'trash') }}><div className="px-4 mx-2 hover:font-bold py-2 rounded-lg text-red-500 font-semibold flex hover:bg-gray-100">{elem.status !== 'trash' ? "Delete" : 'Delete Permanantely'}</div></li>
//                     </div>
//                 </div> */}

//             {editC && isIt && mode === 's' &&
//                 <div className='pt-4 lg:w-max col-span-12 flex flex-col order-5 border-gray-200 border-t-2'>
//                     <div className='w-[20rem]'>
//                         <Select
//                             defaultValue={subBranch}
//                             style={{
//                                 width: 120,
//                             }}
//                             onChange={handleChange}
//                             options={[
//                                 {
//                                     value: 'city',
//                                     label: 'New City',
//                                     disabled: branch != 'country'
//                                 },
//                                 {
//                                     value: 'brands',
//                                     label: 'Add Brand',
//                                 },
//                                 {
//                                     value: 'companies',
//                                     label: 'Add Company',
//                                 },
//                                 {
//                                     value: 'groups',
//                                     label: 'Add Group',
//                                 },
//                                 {
//                                     value: 'underage',
//                                     label: 'Add Underage',
//                                 }
//                                 // {
//                                 //   value: 'disabled',
//                                 //   label: 'Disabled',
//                                 //   disabled: true,
//                                 // },
//                             ]}
//                         />
//                     </div>
//                     <div className='flex lg:left-14 w-full relative'>
//                         <div className='box border-b-2 mr-3 min-w-[52px] hidden md:block rounded-bl-lg h-10 border-l-2 border-blue-200'></div>
//                         <form className='flex flex-col md:flex-row mt-3 w-full justify-center' onSubmit={(e) => { subBranch == 'city' ? CreateDoc(e, scText, elem._id,subBranch) : AddBrands(e,selectedBrand, subBranch, elem._id) }} >
//                             {subBranch == 'city' && branch == 'country' && <input required type="text" value={scText} onChange={(e) => { setScText(e.target.value) }} className='mainInput min-w-[70%] md:min-w-[30rem]' placeholder={`Create a city for ${getTextFromHtml(elem.name)}`} />}
//                             {subBranch !== 'country' && subBranch !== 'city' && <Selector setSelectedBrand={setSelectedBrand} branch={subBranch} className='w-[100%] md:w-[70rem] p-2' required type="text" value={scText} onChange={(e) => { setScText(e.target.value) }} className='mainInput w-[100%] md:min-w-[30rem]' placeholder={`Create a city for ${getTextFromHtml(elem.name)}`} />}
//                             <button type='submit' className='blueBtn text-white font-semibold md:ml-3 h-full mt-4 md:mt-0 bg-blue-500'>{subBranch=='city'?'Create':'Add'}</button>
//                             {/* onClick={createSubcategory} */}
//                         </form>
//                     </div>
//                 </div>}
//             {editC && isIt && mode === 'ss' &&
//                 <div className='w-full pt-4 order-5 col-span-8 flex  border-gray-200 border-t-2'>
//                     <div className='box border-b-2 mr-3 min-w-[52px] h-10 rounded-bl-lg border-l-2 border-blue-200'></div>
//                     <div className='min-w-full grid-cols-4 flex flex-col'>
//                         {elem?.brands?.length > 0 && elem?.brands?.map((el, indexx) => {
//                             return <ShowSubCatetgories parentId={elem._id} key={el?._id} elem={el} index={indexx} editC2={editC2} setEditC2={setEditC2} />
//                         })}{
//                             elem?.brands?.length === 0 && <div className='font-semibold mt-6 text-lg'>
//                                 There are no Brands
//                                 <span onClick={() => { handleDivClick(ind, 's', true) }} className='text-blue-500 mx-2 cursor-pointer text-bold'>Create One</span>
//                             </div>
//                         }
//                     </div>
//                 </div>}
//             {editC && isIt && mode === 'sc' &&
//                 <div className='w-full pt-4 order-5 col-span-8 flex  border-gray-200 border-t-2'>
//                     <div className='box border-b-2 mr-3 min-w-[52px] h-10 rounded-bl-lg border-l-2 border-blue-200'></div>
//                     <div className='min-w-full grid-cols-4 flex flex-col'>
//                         {elem?.companies?.length > 0 && elem?.companies?.map((el, indexx) => {
//                             return <ShowSubCatetgories parentId={elem._id} key={el?._id} elem={el} index={indexx} editC2={editC2} setEditC2={setEditC2} />
//                         })}{
//                             elem?.companies?.length === 0 && <div className='font-semibold mt-6 text-lg'>
//                                 There are no Companies
//                                 <span onClick={() => { handleDivClick(ind, 's', true) }} className='text-blue-500 mx-2 cursor-pointer text-bold'>Create One</span>
//                             </div>
//                         }
//                     </div>
//                 </div>}
//             {editC && isIt && mode === 'sg' &&
//                 <div className='w-full pt-4 order-5 col-span-8 flex  border-gray-200 border-t-2'>
//                     <div className='box border-b-2 mr-3 min-w-[52px] h-10 rounded-bl-lg border-l-2 border-blue-200'></div>
//                     <div className='min-w-full grid-cols-4 flex flex-col'>
//                         {elem?.groups?.length > 0 && elem?.groups?.map((el, indexx) => {
//                             return <ShowSubCatetgories parentId={elem._id} key={el?._id} elem={el} index={indexx} editC2={editC2} setEditC2={setEditC2} />
//                         })}{
//                             elem?.groups?.length === 0 && <div className='font-semibold mt-6 text-lg'>
//                                 There are no Groups
//                                 <span onClick={() => { handleDivClick(ind, 's', true) }} className='text-blue-500 mx-2 cursor-pointer text-bold'>Create One</span>
//                             </div>
//                         }
//                     </div>
//                 </div>}
//             {editC && isIt && mode === 'su' &&
//                 <div className='w-full pt-4 order-5 col-span-8 flex  border-gray-200 border-t-2'>
//                     <div className='box border-b-2 mr-3 min-w-[52px] h-10 rounded-bl-lg border-l-2 border-blue-200'></div>
//                     <div className='min-w-full grid-cols-4 flex flex-col'>
//                         {elem?.underage?.length > 0 && elem?.underage?.map((el, indexx) => {
//                             return <ShowSubCatetgories parentId={elem._id} key={el?._id} elem={el} index={indexx} editC2={editC2} setEditC2={setEditC2} />
//                         })}{
//                             elem?.underage?.length === 0 && <div className='font-semibold mt-6 text-lg'>
//                                 There are no Underages
//                                 <span onClick={() => { handleDivClick(ind, 's', true) }} className='text-blue-500 mx-2 cursor-pointer text-bold'>Create One</span>
//                             </div>
//                         }
//                     </div>
//                 </div>}
//             {editC && isIt && mode === 'l' &&
//                 <div className='w-full pt-4 col-span-8 flex  border-gray-200 border-t-2'>
//                     <div className='box border-b-2 mr-3 min-w-[52px] h-10 rounded-bl-lg border-l-2 border-blue-200'></div>
//                     <div className='min-w-full grid-cols-4 flex flex-col'>
//                         {logData?.length > 0 && logData?.map((elem, indexx) => {
//                             return <div className=''>
//                                 <div className='font-semibold text-sm'>{elem.message}</div>
//                                 <hr />
//                             </div>
//                         })}{
//                             logData?.length === 0 && <div className='font-semibold mt-6 text-lg'>
//                                 There are no Logs Yet
//                             </div>
//                         }
//                     </div>
//                 </div>}
//         </div>
//     )
// }


import React from 'react'

export default function ShowCategories() {
  return (
    <div>ShowCategories</div>
  )
}
