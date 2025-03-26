import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../../../components/ui/Button";
import ApiService from "../../../../lib/Service";
const PasswordInfo = ({callback}) => {
  let [newPasswordData, setNewPasswordData] = useState({
    password: "",
    cpassword: "",
  });
  let [buttonLoader, setButtonLoader] = useState(false);
  let [err, setErr] = useState("");
  let [prBtnLoader, setPrBtnLoader] = useState(false);
  const updatePassword = async (e) => {
    e.preventDefault();
    console.log("in the update Password");
    setPrBtnLoader(true);
    if (newPasswordData.password.length < 8) {
      setPrBtnLoader(false);
      toast.error("Password Should be Greater then 8 characters!");
      return null;
    }
    if (newPasswordData.cpassword !== newPasswordData.password) {
      setPrBtnLoader(false);
      toast.error("Please Confirm Password Correctly!");
      return null;
    }
    try {
      const url = `/api/profile/updatePassword`;
      let res = await ApiService.put(url, {
        password: newPasswordData.password,
      });
      if (res.error) {
        toast.error(res.error);
        return null;
      }
      callback ? callback() : {};
      // setButtonLoader(false)
    } catch (err) {
      toast.error(err.message)
      setPrBtnLoader(false);
    }
  };

  return (
    <form onSubmit={updatePassword} className="max-w-lg">
      <div className="row x-gap-20 y-gap-20">
        <h2 className="font-bold text-2xl lg:text-5xl">Set New Password</h2>
        <p>Please set new Password for login to your Account</p>
        {/* <div className="col-12">
          <div className="form-input ">
            <input type="text" required />
            <label className="lh-1 text-16 text-l ight-1">
              Current Password
            </label>
          </div>
        </div> */}
        {/* End col-12 */}

        <div className="col-12">
          <div className="form-input ">
            <input
              value={newPasswordData.password}
              onChange={(e) => {
                setNewPasswordData({
                  ...newPasswordData,
                  password: e.target.value,
                });
              }}
              type="text"
              required
            />
            <label className="lh-1 text-16 text-light-1">New Password</label>
          </div>
        </div>
        {/* End col-12 */}

        <div className="col-12">
          <div className="form-input ">
            <input
              type="text"
              value={newPasswordData.cpassword}
              onChange={(e) => {
                setNewPasswordData({
                  ...newPasswordData,
                  cpassword: e.target.value,
                });
              }}
              required
            />
            <label className="lh-1 text-16 text-light-1">
              New Password Again
            </label>
          </div>
        </div>
        {/* End col-12 */}

        <div className="col-12">
          <div className="row x-gap-10 y-gap-10">
            <div className="w-full">
              <Button
                type="submit"
                loader={prBtnLoader}
                className="button w-full h-50 px-24 -dark-1 bg-blue-1 text-white"
              >
                Save Changes <div className="icon-arrow-top-right ml-15" />
              </Button>
            </div>
            {/* <div className="col-auto">
              <button className="button h-50 px-24 -blue-1 bg-blue-1-05 text-blue-1">
                Cancel
              </button>
            </div> */}
          </div>
        </div>
        {/* End col-12 */}
      </div>
    </form>
  );
};

export default PasswordInfo;
