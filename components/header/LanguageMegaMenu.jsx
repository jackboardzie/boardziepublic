import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { UseTranslation, useTranslation } from "next-i18next";
import { current } from "@reduxjs/toolkit";
import { useEffect } from "react";

const LanguageMegaMenu = ({ textClass }) => {
  const { i18n } = useTranslation()
  const [click, setClick] = useState(false);
  const handleCurrency = () => setClick((prevState) => !prevState);
  const router = useRouter()
  const { locale } = useRouter()
  const languageContent = [
    { id: 1, language: "English", country: "🇬🇧 English", shortCode: 'en' },
    { id: 2, language: "Spanish", country: "🇪🇸 Español", shortCode: 'es' },
    { id: 9, language: "Chinese", country: "🇨🇳 中文", shortCode: 'zh' },
    { id: 3, language: "Portugues", country: "🇵🇹 Português", shortCode: 'pt' },
    { id: 4, language: "France", country: "🇫🇷 Français", shortCode: 'fr' },
    { id: 5, language: "Italian", country: "🇮🇹 Italiano", shortCode: 'it' },
    { id: 6, language: "German", country: "🇩🇪 Deutsch", shortCode: 'de' },
    { id: 7, language: "Arabic", country: "🇸🇦 العربية", shortCode: 'ar' },
    { id: 8, language: "Dutch", country: "🇳🇱 Nederlands", shortCode: 'nl' },
    { id: 10, language: "Turkish", country: "🇹🇷 Türkçe", shortCode: 'tr' },
  ];

  const [selectedCurrency, setSelectedCurrency] = useState(languageContent && languageContent[0]);

  const cleanPathname = (path) => {
    // Remove any dynamic route segments enclosed in square brackets
    return path.replace(/\[.*?\]/g, '');
  };
  const handleItemClick = (item) => {
    let currentPathname = cleanPathname(router.asPath);

    i18n.changeLanguage(item.shortCode)
    const htmlTag = document.querySelector('html');
    htmlTag.lang = item.shortCode

    // Change the language attribute
    // router.push('/',undefined,item.shortCode)
    //  router.push(currentPathname, undefined, { locale: item.shortCode})

    currentPathname = (item.shortCode !== 'en' ? '/' + item.shortCode : '') + currentPathname

    window.location.assign(currentPathname)
    setSelectedCurrency(item);
    setClick(false);
  };
  useEffect(() => {
    languageContent.map((el) => {
      if (el.shortCode === locale) {
        setSelectedCurrency(el)
      }
    })
  }, [])

  return (
    <>
      <div className="col-auto">
        <button
          className={`d-flex items-center text-14 ${textClass}`}
          onClick={handleCurrency}
        >
          {/* <Image
            width={20}
            height={20}
            src="/img/general/lang.png"
            alt="image"
            className="rounded-full mr-10"
          /> */}
          <span className="js-language-mainTitle">
            {" "}
            {selectedCurrency.country}
          </span>
          <i className="icon-chevron-sm-down text-7 ml-15" />
        </button>
      </div>

      <div className={`langMenu js-langMenu ${click ? "" : "is-hidden"}`} style={{ paddingTop: '50px !important' }}>
        <div className="currencyMenu__bg" onClick={handleCurrency}></div>
        <div className="langMenu__content bg-white rounded-4">
          <div className="d-flex items-center justify-between px-30 py-20 sm:px-15 border-bottom-light">
            <div className="text-20 fw-500 lh-15">Select your language</div>
            {/* End title */}
            <button className="pointer" onClick={handleCurrency}>
              <i className="icon-close" />
            </button>
            {/* End colse button */}
          </div>
          {/* Emd flex-wrapper */}
          <ul className="modalGrid px-30 py-30 sm:px-15 sm:py-15">
            {languageContent.map((item) => (
              <li
                className={`modalGrid__item js-item ${selectedCurrency.country === item.country ? "active" : ""
                  }`}
                key={item.id}
                onClick={() => handleItemClick(item)}
              >
                <div className="py-10 px-15 sm:px-5 sm:py-5">
                  <div className="text-15 lh-15 fw-500 text-dark-1">
                    {item.language}
                  </div>
                  <div className="text-14 lh-15 mt-5 js-title">
                    {item.country}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* End langMenu */}
      </div>
    </>
  );
};

export default LanguageMegaMenu;
