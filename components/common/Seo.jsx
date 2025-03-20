import Head from "next/head";
import { useRouter } from "next/router";

export default function Seo({ pageTitle }){
  // const {locale} = useRouter()
  return (<>
    <Head>
      <title>
        {pageTitle &&
          `${pageTitle} | Boardzie`}
      </title>
      
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
  </>
  )
        }


