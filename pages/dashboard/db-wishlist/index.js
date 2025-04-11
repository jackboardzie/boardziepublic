import Seo from "../../../components/common/Seo";
import Sidebar from "../common/Sidebar";
import Header from "../../../components/header/dashboard-header";
import Footer from "../common/Footer";
import WishlistTable from "../../../components/db-whishlist/components/WishlistTable";
import Dashboard from "../Dashboard";
const index = () => {
  return (
    <Dashboard>
      <Seo pageTitle="Wishlist" />
      {/* End Page Title */}

      <div className="header-margin"></div>

      <Header />
      {/* End dashboard-header */}

      <div className="dashboard">
        <div className="dashboard__sidebar bg-white scroll-bar-1">
          <Sidebar />
          {/* End sidebar */}
        </div>
        {/* End dashboard__sidebar */}

        <div className="dashboard__main">
          <div className="dashboard__content bg-light-2">
            <div className="row y-gap-20 justify-between items-end pb-[60px] lg:pb-[40px] md:pb-[32px]">
              <div className="col-12">
                <h1 className="text-30 lh-14 fw-600">Liked Billboards</h1>
                <div className="text-15 text-light-1">
                  Here you can just Review you Liked Billboards
                </div>
              </div>
              {/* End .col-12 */}
            </div>
            {/* End .row */}

            <div className="py-30 px-30 rounded-4 bg-white shadow-3">
              <WishlistTable />
              {/* End tabs */}
            </div>

            <Footer />
          </div>
          {/* End .dashboard__content */}
        </div>
        {/* End dashbaord content */}
      </div>
      {/* End dashbaord content */}
    </Dashboard>
  );
};

export default index;
