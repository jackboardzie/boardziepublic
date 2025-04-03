import React, { useEffect } from "react";
import { Share2 } from "lucide-react";
import { Heart } from "lucide-react";
export default function SingleBox({
  billboard,
  isSelected,
  index,
  handleSidebarClick,
}) {
  return (
    <div
      key={billboard.id}
      className={`p-2 cursor-pointer rounded-lg mb-2 ${
        isSelected ? "bg-blue-200 text-white" : "bg-white"
      }`}
      onClick={() => handleSidebarClick(billboard)}
    >
      <div className="font-semibold flex justify-between w-full text-md text-blue-800">
        <div>
          Location ID : <span className="">{billboard._id.slice(0, 6)}</span>
        </div>
        <div className="flex gap-2">
          <div className="bg-gray-100 p-2 rounded-full w-fit h-fit">
            <Heart size={16} className="text-black"/>
          </div>
          <div className="bg-gray-100 p-2 rounded-full w-fit h-fit">
            <Share2 size={16} />
          </div>
        </div>
      </div>
      {/* Google Street View Image */}
      <div className="flex w-full gap-2">
        <div>
          <img
            src={`https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${billboard.location.coordinates[1]},${billboard.location.coordinates[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
            alt="Billboard Location"
            className="rounded-lg w-[8rem] mt-2"
          />
        </div>
        <div className="w-full">
          <ul>
            <li className="font-semibold text-sm text-gray-600">
              State :{" "}
              <span className="font-normal">{billboard.location.state}</span>
            </li>
            <li className="font-semibold text-sm text-gray-600">
              City :{" "}
              <span className="font-normal">{billboard.location.city}</span>
            </li>
            <li className="font-semibold text-sm text-gray-600">
              Type :{" "}
              <span className="font-normal">
                {billboard.mediaType[0] || "N/A"}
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
