// import React, { useContext, useEffect, useState } from 'react';
// // import { Select } from 'antd'
// import axios from 'axios';
// import userContex from '../../../../components/context/userContex';

// const Selector = ({ className ,branch,setSelectedBrand}) => {
//     const i = useContext(userContex)
//     const [options,setOptions] = useState([])
//     function handleChange(e) {
//         console.log('In the handle change function of Selector')
//         console.log(e)
//         setSelectedBrand(e)
//     }
//     async function fetchVals(){
//         try{
//         let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/getVals?branch=${branch}`
//         let res = await axios.get(url)
//         setOptions(res.data.data)
//         console.log(res.data)
//         }catch(err){
//             console.log(err)
//             i.showAlert(err?.respnose?.data?.message || 'Internal Server Error Occurred')
//         }
//     }
//     useEffect(()=>{
//         fetchVals()
//     },[branch])
//     return (
//         <Select
//             className={className}
//             showSearch
//             style={{ width: 200 }}
//             placeholder="Search to Select"
//             optionFilterProp="children"
//             onChange={handleChange}
//             filterOption={(input, option) => (option?.label ?? '').includes(input)}
//             filterSort={(optionA, optionB) =>
//                 (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
//             }
//             options={options}
//         />
//     );
// }
// let opt = [
//     {
//         value: '1',
//         label: 'Not Identified',
//     },
//     {
//         value: '2',
//         label: 'Closed',
//     },
//     {
//         value: '3',
//         label: 'Communicated',
//     },
//     {
//         value: '4',
//         label: 'Identified',
//     },
//     {
//         value: '5',
//         label: 'Resolved',
//     },
//     {
//         value: '6',
//         label: 'Cancelled',
//     },
// ]
// export default Selector;


import React from 'react'

export default function Selector() {
  return (
    <div>Selector</div>
  )
}
