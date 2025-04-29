import React, { useEffect, useRef, useState } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/Button";
import DialogHeader from "./StreetViewModal/Header";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import { useBillboardHook } from "@/components/context/BillboardContext";
import DynamicImageGrid from "./DynamicImageGrid"
import ApiService from "@/lib/Service";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MdKeyboardArrowDown } from "react-icons/md";
import { formatDate, formatTime } from "@/lib/utils";
import { getDaysSince } from "@/utils";

export default function StreetViewDialogue({
  isDialogOpen,
  setIsDialogOpen,
  selectedBillboard,
}) {
  const streetViewRef = useRef(null);
  const { likeBillboard } = useBillboardHook();
  const { user } = useAuth();
  const router = useRouter()
  const { useModal } = useMainContext();
  const [isLiked, setIsLiked] = useState(
    user?.likedBillboards?.includes(selectedBillboard?._id)
  );
  const [isHiddenByUser, setIsHiddenByUser] = useState(
    user?.hideBillboards?.includes(selectedBillboard?._id)
  );
  const [roadWay, setRoadyWay] = useState(null)
  useEffect(() => {
    // console.log("User is ", user);
    if (isDialogOpen && selectedBillboard) {
      const streetViewCoordinates = {
        lat: selectedBillboard.location.coordinates[1],
        lng: selectedBillboard.location.coordinates[0],
      };

      const streetViewService = new google.maps.StreetViewService();
      streetViewService.getPanorama(
        { location: streetViewCoordinates, radius: 50 },
        (data, status) => {
          // console.log("Street View Status:", status);
          if (status === google.maps.StreetViewStatus.OK) {
            // console.log("Street View Data:", data);
            streetViewRef.current = new google.maps.StreetViewPanorama(
              document.getElementById("street-view"),
              {
                position: streetViewCoordinates,
                pov: { heading: 0, pitch: 0 },
                zoom: 1,
              }
            );
          } else {
            console.error("Street View not available for this location.");
          }
        }
      );
    }
  }, [isDialogOpen, selectedBillboard]);

  const shareLoc = () => {
    navigator.clipboard.writeText(
      `${process.env.NEXT_PUBLIC_FRONTED_URL}/search?billboardId=${selectedBillboard._id}`
    );
    toast.success("Location Copied Successfully");
  };

  const LikeBillboards = async () => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      likeBillboard(selectedBillboard?._id);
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

  const hideBillboard = async () => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      const newHideState = !isHiddenByUser;
      setIsHiddenByUser(newHideState)
      let res = await ApiService.post(`/api/billboards/billboardVisibility/${selectedBillboard?._id}`)
      if (res?.success) {
        setIsHiddenByUser(newHideState);
        const isHidden = res?.isHide ? "Billboard added in Hidden List" : "Billboard removed from Hidden List"
        toast.success(isHidden);
        router.refresh()
      }
    } catch (err) {
      toast.error("Error liking billboard");
    }
  };

  useEffect(() => {
    if (user && selectedBillboard) {
      setIsLiked(user?.likedBillboards?.includes(selectedBillboard._id));
      setIsHiddenByUser(
        !!user?.hideBillboards?.includes(selectedBillboard?._id)
      );
    }
  }, [user, selectedBillboard]);

  useEffect(() => {
    getRoadwayFromCoordinates().then((roadway) => {
      setRoadyWay(roadway)
    });
  }, []);

  const getRoadwayFromCoordinates = async () => {
    if (!selectedBillboard || !selectedBillboard?.location?.coordinates?.[1] || !selectedBillboard?.location?.coordinates?.[0]) {
      return null
    }
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${selectedBillboard?.location?.coordinates?.[1]},${selectedBillboard?.location?.coordinates?.[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`
      );
      const data = await response.json();

      if (data.status === "OK") {
        const results = data.results;
        const roadway = results
          .flatMap(result => result.address_components)
          .find(component => component.types.includes("route"));

        return roadway?.long_name || null;
      } else {
        console.error("Geocoding error:", data.status);
        return null;
      }
    } catch (error) {
      console.error("Error fetching roadway:", error);
      return null;
    }
  };




  const handleConverstationWithOwner = async (ownerId) => {
    if (!user) {
      useModal("login");
      toast.error("Please login to like this billboard");
      return;
    }
    try {
      if (!ownerId) {
        toast.error("Conversation is disable right now!")
      } else {
        let url = `/api/conversation/create`
        let payload = {
          user1: user?._id,
          user2: ownerId
        }
        let res = await ApiService.post(url, payload)
        if (res?.success) {
          console.log(res)
          router.push(`/dashboard/inbox?convId=${res?.data?._id}&ownerId=${ownerId}`)
        } else {
          toast.error("Internal Server Error")
        }
      }
      toast.success
    } catch (err) {
      toast.error("Internal Server Error");
    }
  }


  // let images = [
  //   `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  //   `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  //   `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  //   `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  //   `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  //   `https://maps.googleapis.com/maps/api/streetview?size=300x150&location=${30.484390764806143},${-97.665260644458}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`,
  // ]

  let boardZieEstimates = [
    `${(selectedBillboard?.size?.width * selectedBillboard?.size?.height)?.toFixed(0)} sqft`,
    'Affluent Neighborhood',
    'High Traffic Area',
    'User spec',
    'User spec',
    'User spec'
  ]

  let images = selectedBillboard?.images?.length > 0 ? selectedBillboard?.images?.map((img) => img?.url) : [`https://maps.googleapis.com/maps/api/streetview?size=800x400&location=${selectedBillboard?.location?.coordinates[1]},${selectedBillboard?.location?.coordinates[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`]

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[90vw] max-w-[1800px] !rounded-none h-screen overflow-y-auto">
          <DialogHeader
            onClose={() => {
              setIsDialogOpen(false);
            }}
            likeLoc={LikeBillboards}
            shareLoc={shareLoc}
            isLiked={isLiked}
            hideBillboard={hideBillboard}
            isHiddenByUser={isHiddenByUser}
          />

          <div className="w-full">
            <div className="">
              <DynamicImageGrid images={images} status={selectedBillboard?.status} />
              <div className="text-black mt-[20px]">
                <div className="">
                  <div className="flex flex-col gap-[30px]">
                    <div className="flex items-start justify-between gap-[30px]">
                      <div className="flex flex-col gap-[20px] w-[calc(100%-330px)]">
                        <div className="flex items-center gap-[20px] justify-between w-full">
                          <div>
                            <div className="text-[14px] leading-[20px] py-[4px] border-b border-dashed border-gray-600 text-gray-600 w-max flex items-center gap-[3px]">{selectedBillboard?.mediaType?.map((media) => (
                              <div>{media}</div>
                            ))}</div>
                            <div className="text-[32px] leading-[42px] font-semibold">Est. ${selectedBillboard?.price}</div>
                            <div className="text-[20px] leading-[28px] font-semibold text-gray-600">{selectedBillboard?.location?.address}</div>
                          </div>
                          <div className="flex items-center gap-[20px]">
                            {roadWay && <div className="flex flex-col items-center justify-center gap-[2px]">
                              <div className="text-[20px] leading-[28px] font-semibold text-center">{roadWay}</div>
                              <div className="text-[18px] leading-[24px] font-semibold text-gray-600">Roadway</div>
                            </div>}
                            {(selectedBillboard?.size?.width && selectedBillboard?.size?.height) ? <div className="flex flex-col items-center justify-center gap-[2px]">
                              <div className="text-[20px] leading-[28px] font-semibold">
                                {selectedBillboard?.size?.width} x {selectedBillboard?.size?.height}
                              </div>
                              <div className="text-[18px] leading-[24px] font-semibold text-gray-600">Dimensions</div>
                            </div> : ''}
                          </div>
                        </div>
                        <div className="flex flex-col gap-[15px]">
                          <div className="w-max bg-blue-200 px-[15px] py-[5px] text-black text-[20px] leading-[28px] font-bold rounded-[8px]">About Boardzie estimates</div>
                          <div className="grid grid-cols-3 gap-[5px]">
                            {boardZieEstimates?.map((point, index) => (
                              <div className="py-[20px] px-[20px] flex items-center justify-center bg-[#f2f2f2] rounded-[6px] font-bold text-center"
                                key={`boardzie-estimated-point-${index + 1}`}>
                                {point}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="border w-full my-[15px]" />
                      </div>
                      <div className="w-[300px] shrink-0 flex flex-col gap-[20px] relative">
                        <div className="border-2 rounded-[8px] p-[10px] cursor-pointer w-full">
                          <div className="rounded-[8px] h-[100px] text-[30px] leading-[40px] font-bold text-white bg-blue-800 hover:bg-blue-900 duration-200 transition-colors flex items-center justify-center">Contact Boardzie</div>
                        </div>
                        <div onClick={() => selectedBillboard?.owner?._id && handleConverstationWithOwner(selectedBillboard?.owner?._id)} className="border-2 rounded-[8px] p-[10px] cursor-pointer flex flex-col gap-[10px] items-center justify-center w-full">
                          {selectedBillboard?.owner?.userAvatar && <div className="border-[6px] border-gray-500 rounded-full w-[160px] h-[160px] relative shrink-0">
                            <Image src={selectedBillboard?.owner?.userAvatar} alt="user logo" width={150} height={150} className="w-[150px] h-[150px] object-cover object-center" />
                          </div>}
                          <div className="w-full rounded-[8px] p-[14px] px-[20px] text-[20px] leading-[28px] font-bold text-white bg-blue-800 hover:bg-blue-900 duration-200 transition-colors flex items-center justify-center">Chat now with {selectedBillboard?.owner?.name}</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-[5px]">
                      <div className="text-[35px] leading-[45px] font-black text-black">About this sign</div>
                      <div className="w-max py-[5px] px-[14px] flex items-center justify-center bg-[#f2f2f2] rounded-[6px] font-bold text-center uppercase text-gray-700">Panoramic Ocean Views</div>
                      <div className="">
                        {/* {selectedBillboard?.description} */}
                        <DescriptionExpand
                          selectedBillboard={selectedBillboard}
                          roadWay={roadWay}
                          text={`Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.`}
                        />
                      </div>
                    </div>
                    <div className="text-[18px] leading-[26px] text-black flex items-center gap-[14px]">
                      <div className="flex items-center gap-[5px]">
                        <span className="font-medium">{getDaysSince(selectedBillboard?.createdAt)} days</span>
                        <span className="text-gray-600">on</span>
                        <span className="font-medium">Boardzie</span>
                      </div>
                      <div className="flex items-center gap-[5px]">
                        <span className="">1,165</span>
                        <span className="font-medium border-b border-dashed text-gray-600 border-gray-600">views</span>
                      </div>
                      <div className="text-gray-600">|</div>
                      <div className="flex items-center gap-[5px]">
                        <span className="">{selectedBillboard?.likeCount}</span>
                        <span className="font-medium border-b border-dashed text-gray-600 border-gray-600">saves</span>
                      </div>
                    </div>
                    <div className="text-[16px] leading-[22px] text-gray-600">
                      <div>Boardzie last checked: 13 hours ago</div>
                      <div>Listing updated: {formatDate(selectedBillboard?.updatedAt)} at {formatTime(selectedBillboard?.updatedAt)}</div>
                      <div className="mt-[6px]">
                        <div>Listed by:</div>
                        <div>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, numquam.</div>
                        <div>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, numquam.</div>
                      </div>
                    </div>
                    <div id="street-view" className="w-full h-[400px] bg-gray-200"></div>
                    <div className="border w-full my-[15px]" />
                    <div>
                      <div className="text-[30px] leading-[40px] font-black text-black">Getting around</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

const DescriptionExpand = ({ text, maxLength = 500, selectedBillboard, roadWay }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  if (text?.length > 0) {
    return (
      <div className="flex flex-col gap-[10px]">
        <div className="px-[20px] py-[15px] text-[16px] leading-[24px] font-semibold">{isExpanded ? text : text.length > maxLength ? text.slice(0, maxLength) + "..." : text}</div>
        {text.length > maxLength && (
          <button onClick={toggleExpansion} className="text-blue-800 hover:underline cursor-pointer w-max flex items-center gap-[3px]">
            <div><MdKeyboardArrowDown size={35} className={`${isExpanded ? "-rotate-180" : "rotate-0"} duration-200 transition-all`} /></div>
            <div className="text-[20px] font-semibold">{isExpanded ? "Show less" : "Show more"}</div>
          </button>
        )}
      </div>
    );
  } else {
    return (
      <div className="px-[20px] py-[15px] text-[16px] leading-[24px] font-semibold">
        This is a {selectedBillboard?.size?.width * selectedBillboard?.size?.height}sqft {selectedBillboard?.mediaType} billboard located on {roadWay} in {selectedBillboard?.location?.city}, {selectedBillboard?.location?.state}. Because this location comes from a public data source, that's all we know about this sign for now. Contact us today and our team will be able to assist you further.
      </div>
    )
  }
};