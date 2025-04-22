import React, { useEffect, useState } from "react";
import { Share2 } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { Heart } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import { useBillboardHook } from "@/components/context/BillboardContext";
export default function SingleBox({
  billboard,
  isSelected,
  index,
  handleSidebarClick,
}) {
  const {useModal} = useMainContext();
  const { likeBillboard } = useBillboardHook();
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(
    user?.likedBillboards?.includes(billboard?._id)
  );
  const shareLoc = () => {
    navigator.clipboard.writeText(
      `${process.env.NEXT_PUBLIC_FRONTED_URL}/search?billboardId=${billboard?._id}`
    );
    toast.success("Location Copied Successfully");
  };

  const LikeBillbaords = async () => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      likeBillboard(billboard?._id);
      toast.success(
        isLiked
          ? "Billboard Unliked successfully"
          : "Billboard liked successfully"
      );
      await setIsLiked(!isLiked);
    } catch (err) {
      toast.error("Error liking billboard");
    }
  };

  return (
    <div
      key={billboard?._id}
      className={`p-2 cursor-pointer rounded-lg mb-2 ${
        isSelected ? "bg-blue-200 text-white" : "bg-white"
      }`}
      onClick={() => handleSidebarClick(billboard)}
    >
      <div className="font-semibold flex justify-between w-full text-md text-blue-800">
        <div>
          Location ID : <span className="">{billboard?._id?.slice(0, 6)}</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              LikeBillbaords();
            }}
            className={`${
              isLiked ? "bg-red-100" : "bg-gray-100"
            } p-2 rounded-full w-fit h-fit`}
          >
            {!isLiked && <Heart size={16} className={`text-black`} />}
            {isLiked && <FaHeart size={16} className={`text-red-500`} />}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              shareLoc();
            }}
            className="bg-gray-100 p-2 rounded-full w-fit h-fit"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>
      {/* Google Street View Image */}
      <div className="flex w-full gap-2">
        <div>
          <img
            src={`https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${billboard?.location?.coordinates?.[1]},${billboard?.location?.coordinates?.[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
            alt="Billboard Location"
            className="rounded-lg w-[8rem] mt-2"
          />
        </div>
        <div className="w-full">
          <ul>
            <li className="font-semibold text-sm text-gray-600">
              State :{" "}
              <span className="font-normal">{billboard?.location?.state}</span>
            </li>
            <li className="font-semibold text-sm text-gray-600">
              City :{" "}
              <span className="font-normal">{billboard?.location?.city}</span>
            </li>
            <li className="font-semibold text-sm text-gray-600">
              Type :{" "}
              <span className="font-normal">
                {billboard?.mediaType?.[0] || "N/A"}
              </span>
            </li>
            <li className="font-semibold text-sm text-gray-600">
              Roadway :{" "}
              <span className="font-normal">{"jack@boardzie.com"}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
