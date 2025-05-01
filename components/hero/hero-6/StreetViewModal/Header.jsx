import React from "react";
import { ChevronLeft } from "lucide-react";
import { Share2 } from "lucide-react";
import { Heart } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { MdHideSource } from "react-icons/md";
import { MdDisabledVisible } from "react-icons/md";
export default function DialogHeader({ onClose, shareLoc, likeLoc, isLiked, hideBillboard, isHiddenByUser }) {
  return (
    <div className="flex justify-between items-center border-b border-gray-300 h-[100px] relative">
      <button onClick={onClose} className="flex items-center gap-1">
        <ChevronLeft size={25} />
        <span className="hidden md:block">Back to search</span>
      </button>
      <div className="">
        <img
          src="/img/general/new-logo.png"
          className="h-9 mx-auto max-md:h-6"
          alt="Boardzie Logo"
        />
      </div>
      <div className="flex items-center gap-1 w-[250px] max-md:w-[100px]">
        <div className="flex gap-2">
          <SideButton
            onClick={likeLoc}
            icon={!isLiked ? <Heart size={16} className={`text-black`} /> : <FaHeart size={16} className={`text-red-500`} />}
            title={isLiked ? 'Liked' : 'Like'}
          />
          <SideButton
            onClick={shareLoc}
            icon={<Share2 size={16} />}
            title={'Share'}
          />
          <SideButton
            onClick={hideBillboard}
            icon={!isHiddenByUser ? <MdHideSource size={16} /> : <MdDisabledVisible size={16} />}
            title={!isHiddenByUser ? 'Hide' : 'Show'}
          />
        </div>
      </div>
    </div>
  );
}

const SideButton = ({
  title,
  icon,
  onClick
}) => {
  return (
    <button
      onClick={onClick}
      className="p-2 flex min-w-max gap-2 items-center rounded-full w-fit h-fit"
    >
      {icon}
      <span className="hidden md:block">{title}</span>
    </button>
  )
}