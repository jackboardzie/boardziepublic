import Seo from "@/components/common/Seo";
import Sidebar from "@/pages/dashboard/common/Sidebar";
import Header from "@/components/header/dashboard-header";
import Footer from "@/pages/dashboard/common/Footer";
import Billboard from "@/components/Billboard/Billboard";
import Dashboard from "@/pages/dashboard/Dashboard";
import { useRouter } from 'next/router'
import { useEffect, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import dynamic from "next/dynamic";
import { useBillboardHook } from "@/components/context/BillboardContext";
import AddMoreListingPopup from "@/components/common/AddMoreListingPopup/AddMoreListingPopup";
import { LuLoaderCircle } from "react-icons/lu";

const Index = () => {
    const router = useRouter()
    const isSuccess = router.query.success == "true"
    const { getBillboardById } = useBillboardHook()
    const [data, setData] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchBillboardById = async () => {
        try {
            setIsLoading(true)
            let billboard = await getBillboardById(router?.query?.id);
            console.log("Billboard: ", billboard)
            if (!billboard?.success) {
                setIsLoading(false)
                setError(billboard?.message)
                return
            }
            billboard = billboard.data;
            // console.log("The Billboard is ", billboard);
            if (billboard) {
                setData(billboard);
            }
            setIsLoading(false)
        } catch (err) {
            setIsLoading(false)
            console.error(err);
        }
    };

    useEffect(() => {
        fetchBillboardById()
    }, [])

    return (
        <Dashboard>
            <Seo pageTitle={data?.title ?? "Billboard"} />
            <div className="header-margin"></div>
            <Header />
            <div className="dashboard">
                <div className="dashboard__sidebar bg-white scroll-bar-1">
                    <Sidebar />
                </div>
                <div className="dashboard__main">
                    {isLoading ? <div className='w-full h-[60vh] flex items-center justify-center text-[34px] leading-[42px]'>
                        <LuLoaderCircle className='size-[30px] text-blue-500 animate-spin' />
                    </div>
                        :
                        error !== null && error?.length > 0 ? (<div className="flex w-full items-center justify-center" >
                            <div className="text-[20px] leading-[30px] text-red-500">{error}</div>
                        </div>)
                            : (<div className="dashboard__content bg-light-2">
                                {data && data !== null && <div className="row y-gap-20 justify-between items-end pb-[60px] lg:pb-[40px] md:pb-[32px]">
                                    <div className="">
                                        <div className="w-full flex items-center justify-between">
                                            <h1 className="text-30 lh-14 fw-600">{data?.title}</h1>
                                            {/* <div className='text-[16px] leading-[22px] border-[1.5px] border-blue-800 w-max px-[10px] py-[3px] rounded-[4px] text-blue-800 capitalize font-semibold'>{defBillingStats[data?.billingStatus]}</div> */}
                                            {data?.uploadedBy !== "Admin" && <div className='text-[16px] leading-[22px] border-[1.5px] border-blue-800 w-max px-[10px] py-[3px] rounded-[4px] text-blue-800 capitalize font-semibold'>{data?.status}</div>}
                                        </div>
                                        <div className="text-[15px] leading-[20px] flex items-center gap-[5px]">
                                            <FaLocationDot className='shrink-0' />
                                            <div className=''>{data?.location?.address}</div>
                                        </div>
                                    </div>
                                </div>}
                                {data && data !== null && <Billboard data={data} />}
                                <Footer />
                            </div>)}
                </div>
            </div>
            {data && data !== null && <AddMoreListingPopup showPopup={isSuccess} listingType={data?.listingType == "Rent" ? "rent" : "sale"} />}
        </Dashboard >
    );
};

export default dynamic(() => Promise.resolve(Index), { ssr: false });


const defBillingStats = {
    "active": "Active",
    "inactive": "Inactive",
    "not_paid": "Not Paid"
}
