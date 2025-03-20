import react from 'react'
import { GetServerSideProps } from 'next';
import { useEffect, useState } from 'react';
import axios from "axios"
import GetData from "../../components/home/home-6/Get_links"
// import { Router } from 'express';
// import { useRouter } from 'next/router';
import dynamic from "next/dynamic";
import CallToActions from "../../components/common/CallToActions";
import Seo from "../../components/common/Seo";
import DefaultHeader from "../../components/header/default-header";
import DefaultFooter from "../../components/footer/default";
import NotFound from "../../components/common/NotFound";
export default function Sitemap(props) {
    // const router = useRouter()
    if (props?.notFind) {
        return (
            <>
                <DefaultHeader />
                <NotFound />
                <DefaultFooter />

            </>
        )
    } else {

        return null;
    }
}

// context.res.setHeader({ name: 'Content-Type', value: 'text/xml' })
export async function getServerSideProps(context) {
    const query = context.query
    
    const inputString = query?.slug; // Replace this with your input string
    const regexPattern = /_sitemap\.xml$/;
    let cond = regexPattern.test(inputString)

    if (cond) {
        const xml = await generateSitemap(query.slug)
        if(xml){
        context.res.setHeader('Content-Type', 'application/xml');
        context.res.write(xml);
        context.res.end()
        return {
            props: {
                headers: { name: 'Content-Type', value: 'application/xml' },
            }
        }
    }else{
        return {
            props: {
                notFind: true
            }
        }
    }
    } else {
        return {
            props: {
                notFind: true
            }
        }
    }
}


async function generateSitemap(count) {
    let pages = await GetData(count?'city':'country', count)
if(pages){
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages?.map(el => {
        return `<url><loc>https://www.boardzie.com/${el}</loc>
    <lastmod>2022-06-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority></url>`
    }).join('\n')}

</urlset>`
}else{
    return null
}
}