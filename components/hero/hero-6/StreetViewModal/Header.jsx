import React from "react";
import { ChevronLeft } from "lucide-react";
import { Share2 } from "lucide-react";
import { Heart } from "lucide-react";
import { FaHeart } from "react-icons/fa";
export default function DialogHeader({ onClose, shareLoc, likeLoc, isLiked }) {
  return (
    <div className="flex justify-between items-center  border-b border-gray-300">
      <button onClick={onClose} className="flex items-center gap-1">
        <ChevronLeft size={25} />
        <span className="hidden md:block">Back to Map</span>
      </button>
      <div>
        <img
          src="/img/general/logo.png"
          className="h-12 mx-auto hidden md:block"
          alt="Boardzie Logo"
        />
      </div>
      <div className="flex items-center gap-1">
        <div className="flex gap-2">
          <button
            onClick={likeLoc}
            className={`${
              isLiked ? "bg-red-100" : "bg-gray-100"
            } p-2 flex min-w-max gap-2 items-center rounded-full w-fit h-fit`}
          >
            {!isLiked && <Heart size={16} className={`text-black`} />}
            {isLiked && <FaHeart size={16} className={`text-red-500`} />}
            <span className="hidden md:block">{isLiked?'Liked':'Like'}</span>
          </button>
          <button
            onClick={shareLoc}
            className="bg-gray-100 flex min-w-max gap-2 items-center p-2 rounded-full w-fit h-fit"
          >
            <Share2 size={16} />
            <span className="hidden md:block">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
