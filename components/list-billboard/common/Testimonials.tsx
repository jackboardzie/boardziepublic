"use client"
import React from 'react'
import { useTranslation } from "react-i18next";
import TestimonialsData from "../../home/home-6/Testimonial";

const Testimonials = () => {
    const { t } = useTranslation()
  return (
    <section className="layout-pt-md layout-pb-lg">
        <div className="container">
          <div className="row justify-center text-center">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">
                  {t('Overheard_from_Travelers')}
                </h2>
                <p className=" sectionTitle__text mt-5 sm:mt-0">
                  {t('special_offers_1')}
                </p>
              </div>
            </div>
          </div>
          <div className="relative mt-80 md:mt-40  position-relative">
            <TestimonialsData cardBgClr={"bg-[#f5f5f5]"} />
          </div>
          <div className="row y-gap-30 items-center pt-40 sm:pt-20">
            <div className="col-xl-4">
            </div>
            <div className="col-xl-8">
              <div className="row y-gap-30 justify-between items-center">
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Testimonials
