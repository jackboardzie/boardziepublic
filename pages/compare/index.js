import React from 'react'
import dynamic from "next/dynamic";
import CompareComp from "@/components/pages/compare/CompareComp"
import Head from 'next/head';
import Seo from '@/components/common/Seo';
import Header6 from "@/components/header/header-6";
import Footer5 from "@/components/footer/footer-5";
const Compare = () => {
    return (
        <>
            <Head><meta name="description" content={"Comparison Page helps to compare billboards to find the difference"} /></Head>
            <Seo pageTitle={"Compare Billboards"} />
            <Header6 />
            <section className="layout-pb-md layout-pt-md" data-aos="fade-up">
                <div className="container">
                    <CompareComp />
                </div>
            </section>
            <Footer5 />
        </>
    )
}
export default dynamic(() => Promise.resolve(Compare), { ssr: false });