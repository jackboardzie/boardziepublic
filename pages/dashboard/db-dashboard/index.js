import Seo from "../../../components/common/Seo";
import DashboardCard from "./components/DashboardCard";
import Sidebar from "../common/Sidebar";
import Header from "../../../components/header/dashboard-header";
import ChartSelect from "./components/ChartSelect";
import ChartMain from "./components/ChartMain";
import Link from "next/link";
import RercentBooking from "./components/RercentBooking";
import Footer from "../common/Footer";
import Dashboard from "../Dashboard";
import Categories from "./Categories"
import axios from "axios";
import { useState } from "react";
import Image from "next/image";
const index = ({ host }) => {
  const [isLoading, setIsloading] = useState(false)
  async function handleFileChange(e) {
    setIsloading(true)
    const file = e.target.files && e.target?.files[0];
    
    try {
      let authorization = localStorage.getItem('authorization')
      let url = `${host}/api/v1/data/import`
      let formData = new FormData
      formData.append('file', file)
      
      let res = await axios.post(url, formData, {timeout: 300000, headers: { 'Content-Type': 'mulitpart/form-data', authorization } })
      
      if (res.data.status === 'success') {
        alert(res.data.message)
        location.reload()
      } else {
        alert(res.data.message)
      }
      setIsloading(false)
    } catch (err) {
      alert(err.data.message)
      setIsloading(false)
      if (err.response) {
        
        alert(err.response.data.message)
      } else {
        alert('Internal Server Error Occured')
      }
    }
  }
  return (
    <Dashboard>
      <Seo pageTitle="Dashboard" />
      <div className="header-margin"></div>
      <Header />
      <div className="dashboard">
        <div className="dashboard__sidebar bg-white scroll-bar-1">
          <Sidebar />
          {/* End sidebar */}
        </div>
        {/* End dashboard__sidebar */}

        <div className="dashboard__main">
          <div className="dashboard__content bg-light-2">
            <div className="row y-gap-20 justify-between items-end pb-[60px] lg:pb-[40px] md:pb-[32px]">
              <div className="w-full d-flex justify-between">
                <div>
                  <h1 className="text-30 lh-14 fw-600">Dashboard</h1>
                  {/* <div className="text-15 text-light-1">
                    Lorem ipsum dolor sit amet, consectetur.
                  </div> */}
                </div>
                <div>
                  <div className="d-inline-block mt-15">
                    <label
                      htmlFor="avatar-upload"
                      role="button"
                      className="button h-50 px-24 -dark-1 bg-blue-1 text-white"
                    >
                      {!isLoading && <><i className="icon-upload-file text-20 mr-10" />
                        Import</>}
                      {isLoading && <img style={{ width: '24px' }} className="mx-10" src={'/loading.gif'} />}
                    </label>
                    <input
                      type="file"
                      id="avatar-upload"
                      // accept="image/png, image/jpeg"
                      onChange={handleFileChange}
                      style={{ display: "none" }}
                    />
                  </div>
                </div>

              </div>
              {/* End .col-12 */}
            </div>
            {/* End .row */}
            <Categories />
            {/* <DashboardCard /> */}

            {/* <div className="row y-gap-30 pt-20 chart_responsive">
              <div className="col-xl-7 col-md-6">
                <div className="py-30 px-30 rounded-4 bg-white shadow-3">
                  <div className="d-flex justify-between items-center">
                    <h2 className="text-18 lh-1 fw-500">Earning Statistics</h2>
                    <ChartSelect />
                  </div>

                  <div className="pt-30">
                    <ChartMain />
                  </div>
                </div>
              </div>

              <div className="col-xl-5 col-md-6">
                <div className="py-30 px-30 rounded-4 bg-white shadow-3">
                  <div className="d-flex justify-between items-center">
                    <h2 className="text-18 lh-1 fw-500">Recent Bookings</h2>
                    <div>
                      <Link
                        href="#"
                        className="text-14 text-blue-1 fw-500 underline"
                      >
                        View All
                      </Link>
                    </div>
                  </div>

                  <RercentBooking />
                </div>
              </div>
            </div> */}

            <Footer />
          </div>
        </div>
      </div>
    </Dashboard>
  );
};
// export async function getServerSideProps() { 
//   const host = process.env.NEXT_PUBLIC_SERVER_URL
//   return {
//     props: {
//       host
//     }
//   }
// }
export default index;
