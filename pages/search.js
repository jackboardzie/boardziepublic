import Wrapper from "./layout/wrapper";
import Home6 from "../components/home/home-6/search";
import axios from 'axios'
import Head from "next/head";
const MainRoot = ({ data }) => {

  return (
    <main className="h-screen">
    <Head>
        <link rel="alternate" hrefLang='en' href="https://www.boardzie.com"/>
        <link rel="alternate" hrefLang='es' href="https://www.boardzie.com/es" />
        <link rel="alternate" hrefLang='pt' href="https://www.boardzie.com/pt" />
        <link rel="alternate" hrefLang='fr' href="https://www.boardzie.com/fr" />
        <link rel="alternate" hrefLang='de' href="https://www.boardzie.com/de" />
        <link rel="alternate" hrefLang='ar' href="https://www.boardzie.com/ar" />
        <link rel="alternate" hrefLang='zh' href="https://www.boardzie.com/zh" />
        <link rel="alternate" hrefLang='nl' href="https://www.boardzie.com/nl" />
        <link rel="alternate" hrefLang='tr' href="https://www.boardzie.com/tr" />
      </Head>
 
    <Wrapper>
      <Home6 result={data} />
    </Wrapper>
    </main>
  );
};
// export async function getServerSideProps(context) {
//   const host = process.env.NEXT_PUBLIC_SERVER_URL
//   let result = null
//   try{
//   let url = `${host}/api/v1/links/getRandom?branch=both&limit=100&countryLimit=20`
//   result = await axios.get(url)
//   result = result.data
//   }catch(err){
//     console.log(err)
//   }
  
//   return {
//     props: {
//       data: result
//     }
//   }
// }
export default MainRoot;
