import Document, { Html, Head, Main, NextScript } from "next/document";
import { withTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs';
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
// import { useRouter } from "next/router";
function MyDocument({ currentLocale, elems }) {
  // const router = useRouter()
  const { i18n, t, locales } = useTranslation();
  const activeLanguage = i18n.language;

  return (
    <Html lang={currentLocale}>
      <Head>
        {/* <link rel="alternate" hrefLang='es' href="https://www.boardzie.com/es/uk/aberdeen" /> */}
        {/* <meta 
          name="description"
          content={t('homepage_front_heading')}
  />*/}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        <meta
          name="keywords"
          content="billboard advertising, outdoor ads, digital billboards, marketing, brand visibility, OOH advertising, roadside billboards, advertising spaces, outdoor media, large-scale ads, ad placements, business promotions, brand awareness, billboard rentals, advertising campaigns"
        />

        {elems?.map((el) => {
          return <link rel="alternate" hrefLang={"en"} href={el} />;
        })}

        <link rel="icon" href="/favicon.ico" />
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

// MyDocument.getInitialProps = async (ctx) => {
//
//   const {locales} = ctx
//   // Fetch translations on the server
//   const i18n = await serverSideTranslations(ctx.locale, ['common']);
//   const query = ctx.query
//   const airport = query?.airport
//   const country = query?.country
//
//   const elems = locales.map((el)=>{

//      return `https://www.boardzie.com/${el!=='en'?el+'/':''}${country}/${airport}`
//   })
//   //

//   return {
//     ...i18n,
//     elems
//   };
// };

MyDocument.getInitialProps = async (ctx) => {
  const cache = createCache();
  const originalRenderPage = ctx.renderPage;
  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) => (props) => (
        <StyleProvider cache={cache}>
          <App {...props} />
        </StyleProvider>
      ),
    });

  const initialProps = await Document.getInitialProps(ctx);
  const style = extractStyle(cache, true);
  return {
    ...initialProps,
    styles: (
      <>
        {initialProps.styles}
        <style dangerouslySetInnerHTML={{ __html: style }} />
      </>
    ),
  };
};
// export async function getServerSideProps(ctx) {
//   const { locales } = ctx;
//   const currentLocale = ctx.locale;
//   // Fetch translations on the server
//   const i18n = await serverSideTranslations(ctx.locale, ["common"]);
//   const query = ctx.query;
//   const airport = query?.airport;
//   const country = query?.country;

//   const elems = locales.map((el) => {
//     return `https://www.boardzie.com/${
//       el !== "en" ? el + "/" : ""
//     }${country}/${airport}`;
//   });

//   return {
//     // currentLocale,
//     elems,
//   };
// }

export default withTranslation()(MyDocument);
