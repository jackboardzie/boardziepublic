import Dashboard from "../Dashboard";
import axios from "axios"
import Seo from "../../../components/common/Seo";
import Header from "../../../components/header/dashboard-header";
import Sidebar from "../common/Sidebar";
import Display_messages from "./comp/Display_messages"
const Messages = () => {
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
            </div>
            <div className="dashboard__main">
                <div className="dashboard__content bg-light-2">
                <Display_messages/>
                </div>
            </div>
        </Dashboard>
    )
}
// export async function getServerSideProps(){
   
// }
export default Messages