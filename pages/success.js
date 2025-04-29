import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Seo from "../components/common/Seo";
import DefaultHeader from "../components/header/header-6";
// import Subscription from "@/components/pricing/subscription/Subscription";
import { useRouter } from "next/navigation";
import { LuLoaderCircle } from "react-icons/lu";
import { useAuth } from "../components/context/AuthContext";
import PasswordInfo from "./dashboard/profile/components/PasswordInfo";
const App = () => {
  const { user } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [currentStep, setCurrentStep] = useState(3);

  useEffect(() => {
    // console.log("User is ", user);
    if (user) {
      if (params.get("token")) {
        document.cookie = `authToken=` + params.get("token");
        localStorage.setItem("authToken", params.get("token"));
      }
    } else {
      router.push("/");
    }

    selectComp();
  }, []);

  function selectComp() {
    if (!user?.hasPassword) {
      setCurrentStep(1);
    } else {
      window.location.href = "/";
    }
  }
  return (
    <>
      <Seo pageTitle="Success" />
      {/* header top margin */}

      <DefaultHeader />

      {currentStep == 1 && (
        <div className="flex flex-col items-center bg-white justify-center h-[90vh] text-center">
          <PasswordInfo
            callback={() => {
              window.location.href = "/";
            }}
          />
        </div>
      )}
      {/*
      {currentStep == 2 && <Subscription />}*/}
      {currentStep == 2 && (
        <div className="flex flex-col items-center bg-white justify-center h-screen text-center">
          <div className="animate-spin">
            <LuLoaderCircle
              size={150}
              className="text-blue-800 text-center margin-auto"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default App;
