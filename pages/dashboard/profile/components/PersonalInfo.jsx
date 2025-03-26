import { useState } from "react";
import { useAuth } from "../../../../components/context/AuthContext";
import AvatarUploader from "./AvatarUploader";
import useEditAccount from "@/hooks/useProfile";
import toast from "react-hot-toast"

const PersonalInfo = () => {
  const { editAccount, isLoading, error, success } = useEditAccount();
  const { user } = useAuth();
  const [image,setImage] = useState(user?.image);
  const [data,setData] = useState({name:user?.name,companyName:user?.companyName,address:user?.address,phoneNumber:user?.phoneNumber,email:user?.email})
  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    const reader = new FileReader();

    if (!file) {
      toast.error("Please select an image.");
      return;
    }

    if (file.size > 800 * 1024) {
      toast.error("Image must be smaller than 800KB.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      
      toast.error("Only image files are allowed.");
      return;
    }

    reader.onload = () => {
      setImage(reader.result);
    };
    editAccount({image:file}, () => {
      toast.success("Profile Image Updated Successfully");
    });
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    editAccount(data, () => {
      toast.success("Profile Updated Successfully!")
    });
  };

  const handleChange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }

  const delImage = ()=>{
    setImage("")
  }

  return (
    <>
      <form onSubmit={(e)=>{
        e.preventDefault();
        handleSave()
      }}>
        <AvatarUploader image={image} imageUpload={handleImageChange} delImage={delImage}/>
        {/* End AvatarUploader*/}

        <div className="border-top-light mt-30 mb-30" />

        <div className="col-xl-9">
          <div className="row x-gap-20 y-gap-20">
            <div className="col-12">
              <div className="form-input ">
                <input type="text" name="companyName" onChange={handleChange} required value={data.companyName}/>
                <label className="lh-1 text-16 text-light-1">
                  Business Name
                </label>
              </div>
            </div>
            {/* End col-12 */}
            <div className="col-12">
              <div className="form-input ">
                <input type="text" required name="name" onChange={handleChange} value={data.name} />
                <label className="lh-1 text-16 text-light-1">User Name</label>
              </div>
            </div>
            {/* End col-12 */}

            {/* <div className="col-md-6">
              <div className="form-input ">
                <input type="text" required />
                <label className="lh-1 text-16 text-light-1">First Name</label>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-input ">
                <input type="text" required />
                <label className="lh-1 text-16 text-light-1">Last Name</label>
              </div>
            </div> */}
            {/* End col-6 */}

            <div className="col-md-6">
              <div className="form-input ">
                <input type="text" required name="email" disabled value={data.email} />
                <label className="lh-1 text-16 text-light-1">Email</label>
              </div>
            </div>
            {/* End col-6 */}

            <div className="col-md-6">
              <div className="form-input ">
                <input type="text" name="phoneNumber" onChange={handleChange} value={data.phoneNumber}/>
                <label className="lh-1 text-16 text-light-1">
                  Phone Number
                </label>
              </div>
            </div>
            {/* End col-6 */}

            <div className="col-12">
              <div className="form-input ">
                <input type="text" name="address" onChange={handleChange} value={data.address} />
                <label className="lh-1 text-16 text-light-1">Enter Your Location</label>
              </div>
            </div>
            {/* End col-6 */}

            {/* <div className="col-12">
              <div className="form-input ">
                <textarea required rows={5} defaultValue={""} />
                <label className="lh-1 text-16 text-light-1">
                  About Yourself
                </label>
              </div>
            </div> */}
          </div>
        </div>
        {/* End col-xl-9 */}

        <div className="d-inline-block pt-30">
          <button
            type="submit"
            className="button h-50 px-24 -dark-1 bg-blue-1 text-white"
          >
            Save Changes <div className="icon-arrow-top-right ml-15" />
          </button>
        </div>
      </form>
    </>
  );
};

export default PersonalInfo;
