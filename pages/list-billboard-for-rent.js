import React from 'react'
import dynamic from "next/dynamic";
import Seo from "../components/common/Seo";
import DefaultHeader from "../components/header/header-6";
import DefaultFooter from "../components/footer/footer-5";
import BillboardListForRent from "../components/list-billboard/BillboardListForRent/BillboardListForRent"

const ListBillboardForRent = () => {
    return (
        <>
            <Seo pageTitle="List Your Billboard For Rent" />
            {/* header top margin */}
            <DefaultHeader />
            <BillboardListForRent />
            <DefaultFooter />
        </>
    )
}
export default dynamic(() => Promise.resolve(ListBillboardForRent), { ssr: false });