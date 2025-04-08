import React from 'react'
import WhyList from '../common/WhyList'
import Plans from '../common/Plans'
import Testimonials from '../common/Testimonials'
import { data } from './data'

const BillboardListForRent = () => {
    return (
        <section>
            <WhyList data={data?.whyListData} />
            <Plans data={data?.plansData} />
            <Testimonials />
        </section>
    )
}

export default BillboardListForRent
