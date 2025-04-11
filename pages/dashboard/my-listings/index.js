import Seo from "../../../components/common/Seo";
import Sidebar from "../common/Sidebar";
import Header from "../../../components/header/dashboard-header";
import Footer from "../common/Footer";
import MyListings from "@/components/my-listings/MyListings";
import Dashboard from "../Dashboard";
const Index = () => {
    return (
        <Dashboard>
            <Seo pageTitle="My Listings" />
            <div className="header-margin"></div>
            <Header />
            <div className="dashboard">
                <div className="dashboard__sidebar bg-white scroll-bar-1">
                    <Sidebar />
                </div>
                <div className="dashboard__main">
                    <div className="dashboard__content bg-light-2">
                        <div className="row y-gap-20 justify-between items-end pb-[60px] lg:pb-[40px] md:pb-[32px]">
                            <div className="col-12">
                                <h1 className="text-30 lh-14 fw-600">My Listings</h1>
                                <div className="text-15 text-light-1">
                                    Manage and track your Billboards listing easily from here.
                                </div>
                            </div>
                        </div>
                        <MyListings />
                        <Footer />
                    </div>
                </div>
            </div>
        </Dashboard>
    );
};

export default Index;
