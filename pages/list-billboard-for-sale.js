import React from 'react'
import dynamic from "next/dynamic";
import Seo from "../components/common/Seo";
import DefaultHeader from "../components/header/header-6";
import DefaultFooter from "../components/footer/footer-5";
import BillboardListForSale from "../components/list-billboard/BillboardListForSale/BillboardListForSale"

const ListBillboardForSale = () => {
    return (
        <>
            <Seo pageTitle="List Your Billboard For Sale" />
            {/* header top margin */}
            <DefaultHeader />
            <BillboardListForSale />
            <DefaultFooter />
        </>
    )
}
export default dynamic(() => Promise.resolve(ListBillboardForSale), { ssr: false });