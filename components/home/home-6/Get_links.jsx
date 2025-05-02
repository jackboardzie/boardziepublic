const axios = require('axios')

export default async function GetData(mode='city',count){
    console.log('in the get data')
    let splitedElem = count?.split('_')
    count = splitedElem?splitedElem[0]:null
    let page =  1
    if(splitedElem && splitedElem?.length==3){
        page = splitedElem[1] || 1
    }

    let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/links/allLinks?mode=${mode}&count=${count}&page=${page}`
    
    console.log(url)
    let result = await axios.get(url)
    // console.log('Result',result)
    result = result?.data?.data
    // console.log('result',result)
    return result
}