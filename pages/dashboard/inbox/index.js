import Seo from "../../../components/common/Seo";
import Sidebar from "../common/Sidebar";
import Header from "../../../components/header/dashboard-header";
import Inbox from "@/components/Inbox/Inbox";
import Dashboard from "../Dashboard";
const InboxMain = () => {
    return (
        <main className="h-screen">
            <Dashboard>
                <Seo pageTitle="Inbox" />
                <div className="header-margin"></div>
                <Header />
                <div className="dashboard">
                    <div className="dashboard__sidebar bg-white scroll-bar-1">
                        <Sidebar />
                    </div>
                    <div className="dashboard__main h-[calc(100vh-60px)] relative">
                        <Inbox />
                    </div>
                </div>
            </Dashboard>
        </main>
    );
};

export default InboxMain;
