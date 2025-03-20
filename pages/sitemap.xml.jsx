import react from 'react'
import { GetServerSideProps } from 'next';
import { useEffect, useState } from 'react';
import axios from "axios"
import GetData from "../components/home/home-6/Get_links"
export default function Sitemap() {
    return null;
}

// context.res.setHeader({ name: 'Content-Type', value: 'text/xml' })
export async function getServerSideProps(context) {
    const xml = await generateSitemap()
    context.res.setHeader('Content-Type', 'application/xml');
    context.res.write(xml);
    context.res.end()
    return {
        props: {
            headers: { name: 'Content-Type', value: 'application/xml' },
        }
    }
}

async function generateSitemap() {
    let pages = await GetData('country')

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages?.map(el => {
        return `<url><loc>https://www.boardzie.com/sitemap/${el}</loc>
    <lastmod>2022-06-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority></url>`
    }).join('\n')}

</urlset>`
}