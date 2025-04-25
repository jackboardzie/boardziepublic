import Head from 'next/head'
import React from 'react'
import Header6 from "../components/header/header-6";
import Footer5 from "../components/footer/footer-5";
import { useTranslation } from 'react-i18next';
import Seo from '@/components/common/Seo';
const testing = () => {
    const { t, i18n } = useTranslation()
    return (
        <>
            <Head>
                <meta name="description" content={t('homepage_front_heading')} />
            </Head>
            <Seo pageTitle={t('homepage_front_heading')} />
            <Header6 />
            <div>

            </div>
            <Footer5 />
        </>
    )
}

export default testing
