// import React, { useContext, useEffect, useState } from 'react';
// import { Button, Modal, Switch } from 'antd';
// import axios from "axios"
// import TinyMCE from "./TinyMCE"
// import userContex from '../context/userContex';
// const App = ({ el, open, setOpen }) => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   //   const [checked,setChecked]= useState(!!!elem?.para)
//   //   const [val,setVal] = useState(elem?.para)
//   const i = useContext(userContex)
//   useEffect(() => {
//     showModal()
//   }, [open])
//   const showModal = () => {
//     if (open) {
//       setIsModalOpen(true);
//     }
//   };
//   const handleOk = async () => {
//     setIsModalOpen(false);
//     setOpen(false)
//   };
//   const handleCancel = () => {
//     setIsModalOpen(false);
//     setOpen(false)
//   };
//   const onChange = async (checked) => {
//     // setChecked(checked)
//     if (checked) {
//       let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/updatePara/${elem._id}`
//       let body = {
//         branch: branch,
//         mode: 'update'
//       }
//       let res = await axios.post(url, body)
//       res = res.data
//       i.showAlert(res.message)
//     }
//   };
//   function properDate(iso) {
//     let date = new Date(iso)
//     return `${date.getDate()}-${date.getMonth()}-${date.getFullYear()}`
//   }
//   function getTime(iso) {
//     let date = new Date(iso)
//     const hours = date.getHours()
//     const ampm = hours >= 12 ? 'PM' : 'AM';
//     const hours12 = hours % 12 || 12;
//     return `${hours12}:${date.getMinutes()} ${ampm}`
//   }
//   return (
//     <>
//       {/* <button type="button" className='' onClick={showModal}>
//         {!main&&<i className='icon-menu-2'></i>}
//         {main&&<div>Edit Default Para</div>}
//       </button> */}
//       <Modal okButtonProps={{ style: { background: '#75C2F6', borderColor: 'white' } }} title={el?.email} open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
//         <b>{properDate(el?.createdAt)}</b>
//         <div className='flex'>
//           <div className='font-bold text-md'>Name :</div>
//           <div className='flex'>{el?.name} <p className='flex ml-2 text-sm'>({getTime(el?.createdAt)})</p></div>
//         </div>
//         <div className='flex'>
//           <div className='font-bold text-md'>Email :</div>
//           <div className='text-cyan-500 ml-3'>{el?.email}</div>
//         </div>
//         <div>
//           <div className='font-bold text-md'>Subject :</div>
//           <div>{el?.subject}</div>
//         </div>
//         <div className='font-bold text-md'>Message :</div>
//         <div>{el?.message}</div>
//         {/* </div> */}
//       </Modal>
//     </>
//   );
// };
// export default App;

import React from 'react'

export default function TableModal() {
  return (
    <div>TableModal</div>
  )
}
