// import React, { useContext, useEffect, useState } from 'react';
// import { Button, Modal, Switch } from 'antd';
// import axios from "axios"
// import TinyMCE from "./TinyMCE"
// import userContex from '../context/userContex';
// const App = ({ elem, branch, main, labelFor, setLabelFor, parentId }) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [checked, setChecked] = useState(main ? false : !!!elem?.para)
//     const [val, setVal] = useState(elem?.para)
//     const [paraHtml, setParaHtml] = useState()
//     const [data, setData] = useState(elem?.head)
//     const i = useContext(userContex)
//     useEffect(() => {
//         setData(elem?.head)
//         if (elem?.head) {
//             console.log('Elem.Data', data)
//             setVal(elem?.head)
//         }else if(elem?.head==""){
//             setData({title:"",description:"",h1:""})
//         }
//     }, [elem])
//     function handleText(el) {
//         setData({ ...data, [el.target.name]: el.target.value })

//     }
//     const showModal = () => {
//         setIsModalOpen(true);
//     };
//     const handleOk = async () => {
//         setIsModalOpen(false);
//         if (!main) {
//             if (!checked) {
//                 try {
//                     //   if(val?.length===0){
//                     //     return i.showAlert('There Should be TextArea Value',true)
//                     //   }
//                     let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/head/updateHead?type=${elem._id}`
//                     // let body ={
//                     //   para:data
//                     // }
//                     let body = data
//                     if (parentId) { body.parentId = parentId }
//                     let res = await axios.post(url, body)
//                     res = res.data
//                     i.showAlert(res.message)
//                 } catch (err) {
//                     err.response ? i.showAlert(err.response.data.message) : i.showAlert('Internal Server Error Occured')
//                 }
//             }
//         } else {
//             try {
//                 let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/head/customizeHead?type=default&for=${labelFor}`
//                 let body = data
//                 if (parentId) { body.parentId = parentId }
//                 let res = await axios.post(url, body)
//                 res = res?.data
//                 i.showAlert(res.message)
//             } catch (err) {

//             }
//         }
//     };
//     const handleCancel = () => {
//         setIsModalOpen(false);
//     };
//     const onChange = async (checked) => {
//         setChecked(checked)
//         if (checked) {
//             try{
//             // http://localhost:8000/api/v1/para/updatePara?type=64cdf6346b818009cf5c9718

//             let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/head/updateHead?type=${elem?._id}&default=true`
//             let body = {
//                 branch: branch,
//                 mode: 'update'
//             }
//             if (parentId) { body.parentId = parentId }
//             let res = await axios.post(url, body)
//             res = res.data
//             i.showAlert(res.message)
//         }catch(err){
//             i.showAlert(err?.response?.data?.message || err?.message)
//             console.log(err)
//         }
//         }
//     };
//     function handleSubmit(e) {
//         e.preventDefault()
//         console.log(data)
//     }
//     return (
//         <>
//             <button type="button" className='' onClick={showModal}>
//                 {!main && <i className='icon-menu-2'></i>}
//                 {main && <div className='py-2 rounded-none'>Edit Default Para</div>}
//             </button>
//             <Modal okButtonProps={{ style: { background: '#75C2F6', borderColor: 'white' } }} title="Edit Page Para" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
//                 {main && <div className='grid grid-cols-10 gap-2 my-2 cursor-pointer w-full'>
//                     <div onClick={() => { setLabelFor('country') }} className={`${labelFor === 'country' ? 'bg-blue-500 text-white' : 'border-2 border-gray-500 '} col-span-5 lg:col-span-2 font-bold text-center rounded-lg p-1 py-1 `} >Country</div>
//                     <div onClick={() => { setLabelFor('airport') }} className={`${labelFor === 'airport' ? 'bg-blue-500 text-white' : 'border-2 border-gray-500 '} col-span-5 lg:col-span-2 font-bold p-1 py-1 text-center rounded-lg `} >Airports</div>
//                     <div onClick={() => { setLabelFor('brand') }} className={`${labelFor === 'brand' ? 'bg-blue-500 text-white' : 'border-2 border-gray-500 '}  col-span-5 lg:col-span-2 font-bold rounded-lg text-center  p-1 py-1`}>Brands</div>
//                     <div onClick={() => { setLabelFor('company') }} className={`${labelFor === 'company' ? 'bg-blue-500 text-white' : 'border-2 border-gray-500 '}  col-span-5 lg:col-span-2 font-bold rounded-lg text-center  p-1 py-1`}>Companies</div>
//                     <div onClick={() => { setLabelFor('group') }} className={`${labelFor === 'group' ? 'bg-blue-500 text-white' : 'border-2 border-gray-500 '}  col-span-5 lg:col-span-2 font-bold rounded-r-lg p-1 text-center rounded-lg py-1 `}>Groups</div>
//                     <div onClick={() => { setLabelFor('underage') }} className={`${labelFor === 'underage' ? 'bg-blue-500 text-white' : 'border-2 border-gray-500 '}  col-span-5 lg:col-span-2 font-bold rounded-r-lg p-1 text-center rounded-lg py-1 `}>Underage</div>
//                 </div>}
//                 {!main && <div className='flex justify-between py-3'>
//                     <div>Use Default Para As Description</div>
//                     <Switch defaultChecked={checked} onChange={(ch) => { onChange(ch) }} />
//                 </div>}
//                 {!checked && (val || !val) && <div>
//                     <form className='flex flex-col' onSubmit={handleSubmit}>
//                         <label className='font-semibold font-lg' htmlFor="title">Title
//                             <input type="text" style={{ border: '2px solid grey' }} className='border-2 border-gray-400 rounded-md p-2 my-2 w-full' name='title' required value={data?.title} onChange={handleText} />
//                         </label>
//                         <label className='font-semibold font-lg' htmlFor="description">Meta Description
//                             <input type="text" style={{ border: '2px solid grey' }} className='border-2 border-gray-400 rounded-md p-2 my-2 w-full' name='description' value={data?.description} required onChange={handleText} />
//                         </label>
//                         <label className='font-semibold font-lg' htmlFor="h1">H1 of Page
//                             <input type="text" style={{ border: '2px solid grey' }} className='border-2 border-gray-400 rounded-md p-2 my-2 w-full' name='h1' value={data?.h1} required onChange={handleText} />
//                         </label>


//                         {/* <button className='bg-blue-500 rounded-lg w-full p-2 text-white font-semibold text-lg' type='submit'>Update</button> */}
//                     </form>
//                 </div>}
//             </Modal>
//         </>
//     );
// };
// export default App;

import React from 'react'

export default function SeoModal() {
  return (
    <div>SeoModal</div>
  )
}
