import Image from "next/image";
import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CloudUpload } from "lucide-react";
const AvatarUploader = ({ image,imageUpload,delImage}) => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  useEffect(()=>{
    console.log('The Image is ',image)
  },[image])
  return (
    <div className="row y-gap-30 items-center">
      <div className="col-auto">
        {image && (
          <div className="d-flex ratio ratio-1:1 w-200">
            <Image
              width={200}
              height={200}
              priority
              src={image}
              alt="avatar"
              className="img-ratio rounded-4"
            />
            <div className="d-flex justify-end gap-2 px-10 py-10 h-100 w-1/1 absolute">
              <div
                className="size-[40px] bg-white rounded-4 flex-center cursor-pointer"
              >
                <label htmlFor="avatar-upload" role="button" className="">
                  <RotateCcw className="text-16" />
                </label>
              </div>
              {/* <div
                className="size-[40px] bg-white rounded-4 flex-center cursor-pointer"
                onClick={delImage}
              >
                <i className="icon-trash text-16" />
              </div> */}
            </div>
          </div>
        )}
        {!image && (
          <label htmlFor="avatar-upload" role="button" className="">
            <div className="cursor-pointer flex flex-col justify-center items-center w-[200px] h-[200px] border-gray-400 border-4 rounded-full">
              <CloudUpload size={60} className="text-blue-600" />
              <div>Upload Your Image</div>
            </div>
          </label>
        )}
      </div>

      {/* <div className="col-auto">
        <h4 className="text-16 fw-500">Your avatar</h4>
        <div className="text-14 mt-5">
          PNG or JPG no bigger than 800px wide and tall.
        </div>
        <div className="d-inline-block mt-15">
          <label
            htmlFor="avatar-upload"
            role="button"
            className="button h-50 px-24 -dark-1 bg-blue-1 text-white"
          >
            <i className="icon-upload-file text-20 mr-10" />
            Browse
          </label>
          <input
            type="file"
            id="avatar-upload"
            accept="image/png, image/jpeg"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
        </div>
        {error && !success && <div className="text-red-1 mt-1">{error}</div>}
      </div> */}
      <input
        type="file"
        id="avatar-upload"
        accept="image/png, image/jpeg"
        onChange={imageUpload}
        style={{ display: "none" }}
      />
    </div>
  );
};

export default AvatarUploader;
