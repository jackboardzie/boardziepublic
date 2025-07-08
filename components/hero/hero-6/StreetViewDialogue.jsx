import React, { useEffect, useRef, useState } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/Button";
import DialogHeader from "./StreetViewModal/Header";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import { useMediaQuery } from "react-responsive";
import { useBillboardHook } from "@/components/context/BillboardContext";
import DynamicImageGrid from "./DynamicImageGrid";
import ApiService from "@/lib/Service";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";
import { MdKeyboardArrowDown } from "react-icons/md";
import { formatDate, formatTime } from "@/lib/utils";
import { getDaysSince, parseDimensionPart } from "@/utils";
import DemographicSection from "./DemographicSection";
import CustomTooltip from "@/components/ui/Tooltip/CustomTooltip";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import NearlyBillboards from "./NearlyBillboards";
import WikiPreview from "./WikiPreview";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import { formatWithCommas } from "@/utils/index";
const mapContainerStyle = {
  width: "100%",
  height: "400px",
};
export default function StreetViewDialogue({
  isDialogOpen,
  setIsDialogOpen,
  selectedBillboard,
}) {
  const streetViewRef = useRef(null);
  const { likeBillboard } = useBillboardHook();
  const { isLoaded } = useGoogleMaps();
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname(); // '/search'
  const searchParams = useSearchParams();
  const { useModal } = useMainContext();
  const mapRef = useRef(null);
  const isMax768 = useMediaQuery({ maxWidth: 768 });
  const [isLiked, setIsLiked] = useState(
    user?.likedBillboards?.includes(selectedBillboard?._id)
  );
  const [isHiddenByUser, setIsHiddenByUser] = useState(
    user?.hideBillboards?.includes(selectedBillboard?._id)
  );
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
      `${process.env.NEXT_PUBLIC_FRONTEND_URL}/search?billboardId=${selectedBillboard._id}`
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
      toast.error("Please login to continue!");
      return;
    }
    try {
      const newHideState = !isHiddenByUser;
      setIsHiddenByUser(newHideState);
      let res = await ApiService.post(
        `/api/billboards/billboardVisibility/${selectedBillboard?._id}`
      );
      if (res?.success) {
        setIsHiddenByUser(newHideState);
        const isHidden = res?.isHide
          ? "Billboard added in Hidden List"
          : "Billboard removed from Hidden List";
        toast.success(isHidden);
        router.refresh();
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
    // Prevent multiple views from same session
    const viewed = sessionStorage.getItem(`viewed_${selectedBillboard?._id}`);
    if (viewed) return;

    const recordView = async () => {
      try {
        const res = await ApiService.post(
          `/api/billboards/${selectedBillboard?._id}/view`
        );
        if (res?.success) {
          sessionStorage.setItem(`viewed_${selectedBillboard?._id}`, "true");
        }
      } catch (error) {
        console.error("Failed to record view:", error);
      }
    };

    if (selectedBillboard?._id) recordView();
  }, [selectedBillboard?._id, user]);

  const handleConverstationWithOwner = async (ownerId) => {
    if (!user) {
      useModal("login");
      toast.error("Please login to continue!");
      return;
    }
    try {
      if (!ownerId) {
        toast.error("Conversation is disable right now!");
      } else {
        let url = `/api/conversation/create`;
        let payload = {
          user1: user?._id,
          user2: ownerId,
        };
        let res = await ApiService.post(url, payload);
        if (res?.success) {
          console.log(res);
          router.push(
            `/dashboard/inbox?convId=${res?.data?._id}&ownerId=${ownerId}`
          );
        } else {
          toast.error("Internal Server Error");
        }
      }
      toast.success;
    } catch (err) {
      toast.error("Internal Server Error");
    }
  };

  const handleMapLoad = (map) => {
    console.log("Map Loaded");
    mapRef.current = map;
  };

  const handleMapIdle = () => {
    if (!mapRef.current) return;

    const bounds = mapRef.current.getBounds();
    const center = mapRef.current.getCenter();

    console.log("Map Idle");
    console.log("Center:", center?.lat(), center?.lng());
    console.log("Bounds:", bounds?.toJSON());

    // Example: fetch billboards in current bounds
    // fetchBillboardsInBounds(bounds);
  };

  let width;
  let height;
  if (selectedBillboard?.size) {
    width = selectedBillboard?.size?.width;
    height = selectedBillboard?.size?.height;
  }
  let boardZieEstimates = [
    `${width && height ? (width * height)?.toFixed(0) : 0} sqft`,
    `${selectedBillboard?.mediaType}`,
    "High Traffic Area",
  ];
  const onClose = () => {
    console.log("Dialog closed");
    setIsDialogOpen(false);

    const params = new URLSearchParams(searchParams.toString());
    params.delete("billboardId"); // remove the param

    const newUrl = params.toString() ? `${pathname}?${params}` : pathname;

    router.replace(newUrl, { scroll: false }); // updates the URL without refresh
  };

  const position = selectedBillboard?.location?.coordinates;

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent
          hideCloseButton={true}
          className="!p-0 w-[95vw] max-w-screen lg:max-w-[1800px] !rounded-none h-screen overflow-x-hidden"
        >
          <DialogHeader
            onClose={onClose}
            likeLoc={LikeBillboards}
            shareLoc={shareLoc}
            isLiked={isLiked}
            hideBillboard={hideBillboard}
            isHiddenByUser={isHiddenByUser}
          />

          <div className="w-full relative z-20 px-3 md:px-6 pt-2.5 max-miniMobile:p-3">
            <div className="z-40 top-3 mb-2 left-3 bg-white shadow-sm text-black text-sm font-semibold border-2 w-fit px-[15px] py-[4px] rounded-[3px] flex items-center gap-[6px]">
              <div
                className={`w-[9px] h-[9px] shrink-0 ${
                  selectedBillboard?.uploadedBy == "Admin"
                    ? "bg-gray-500"
                    : selectedBillboard?.status === "Available"
                    ? "bg-green-500"
                    : selectedBillboard?.status === "Booked"
                    ? "bg-yellow-500"
                    : selectedBillboard?.status === "Sold"
                    ? "bg-red-500"
                    : selectedBillboard?.status === "Unknown" && "bg-gray-500"
                } rounded-full`}
              />
              <div>
                {selectedBillboard?.uploadedBy == "Admin"
                  ? "Unknown"
                  : selectedBillboard?.status}
              </div>
            </div>
            <div className="w-[inherit]">
              <div
                id="street-view"
                className="w-full max-w-[85vw] rounded-3xl h-[600px] bg-gray-200 max-md:h-[300px] mb-[30px]"
              ></div>
              {/* <DynamicImageGrid
                images={selectedBillboard?.images?.map((img) => img?.url)}
                status={
                  selectedBillboard?.uploadedBy == "Admin"
                    ? "Unknown"
                    : selectedBillboard?.status
                }
              /> */}

              <div className="text-black mt-[20px]">
                <div className="">
                  <div className="flex flex-col gap-[30px] max-w-[88vw]">
                    <div className="flex items-start justify-between max-w-[1500px] gap-[30px] flex-col lg:flex-row">
                      <div className="flex flex-col gap-[20px] lg:w-[calc(100%-330px)] lg:max-w-[calc(100%-330px)] w-full ">
                        <div className="flex items-center gap-[20px] justify-between w-full max-xl:flex-col max-xl:!items-start max-xl:gap-[15px]">
                          <div className="flex flex-col gap-[4px]">
                            <div className="text-[14px] leading-[20px] py-[4px] border-b border-dashed border-gray-600 text-gray-600 w-max flex items-center gap-[3px]">
                              {selectedBillboard?.mediaType?.map((media) => (
                                <div>{media}</div>
                              ))}
                            </div>
                            <div className="text-[32px] leading-[42px] font-bold flex items-center gap-[15px] max-mobile:text-[26px] max-mobile:leading-[34px]">
                              <span>
                                {selectedBillboard?.price > 0
                                  ? `$${formatWithCommas(
                                      selectedBillboard?.price
                                    )}${
                                      selectedBillboard?.listingType == "Rent"
                                        ? "/month"
                                        : ""
                                    }${
                                      selectedBillboard?.uploadedBy == "Admin"
                                        ? " est."
                                        : ""
                                    }`
                                  : "Call for Price"}
                              </span>
                              {(selectedBillboard?.price == 0 ||
                                selectedBillboard?.uploadedBy == "Admin") && (
                                <span>
                                  <CustomTooltip
                                    triggerComponent={
                                      <IoIosHelpCircleOutline className="!text-[18px] text-blue-500" />
                                    }
                                    tooltipNote={
                                      selectedBillboard?.price == 0
                                        ? "Price varies — contact the owner for details"
                                        : selectedBillboard?.uploadedBy ==
                                            "Admin" &&
                                          "The price you're looking at here is an estimate based on sign type, traffic, demographics, and other factors.  For the most accurate prices, contact the sign owner or Boardzie directly."
                                    }
                                    className="max-w-[200px] py-[6px]"
                                  />
                                </span>
                              )}
                            </div>
                            <div className="text-[20px] leading-[28px] font-semibold text-gray-600">
                              {selectedBillboard?.location?.city},{" "}
                              {selectedBillboard?.location?.state},{" "}
                              {selectedBillboard?.location?.nearestZip}
                            </div>
                          </div>
                          <div className="flex flex-wrap justify-between lg:items-center gap-4">
                            {selectedBillboard?.location?.display_hwy && (
                              <div className="flex flex-col font-semibold text-gray-500 items-center text-lg">
                                <div className="text-black lg:text-[24px] text-[20px] font-bold">
                                  {selectedBillboard?.location?.display_hwy}
                                </div>
                                <div className="flex gap-2 items-center">
                                  <img
                                    src="/img/icons/noun-road.png"
                                    className="w-5"
                                    alt=""
                                  />
                                  Roadway
                                </div>
                              </div>
                            )}
                            {selectedBillboard?.sqft && (
                              <div className="flex flex-col font-semibold text-gray-500 items-center text-lg">
                                <div className="text-black flex gap-2 items-center lg:text-[24px] text-[20px] font-bold">
                                  {selectedBillboard?.sqft}
                                </div>
                                <div className="flex gap-2 items-center">
                                  <img
                                    src="/img/icons/noun-ruler.png"
                                    className="w-5"
                                    alt=""
                                  />
                                  Size
                                </div>
                              </div>
                            )}
                            <div className="mx-auto lg:mx-[0px]">
                              {selectedBillboard?.traffic_est && (
                                <div className="flex flex-col font-semibold text-gray-500 items-center text-lg">
                                  <div className="text-black lg:text-[24px] text-[20px] font-bold">
                                    ~
                                    {
                                      selectedBillboard?.traffic_est.split(
                                        "–"
                                      )[0]
                                    }
                                  </div>
                                  <div className="flex gap-2 items-center">
                                    <img
                                      src="/img/icons/noun-car.png"
                                      className="w-5"
                                      alt=""
                                    />
                                    Traffic Range
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        {/* <div className="flex flex-col gap-[15px]">
                          <div className="w-max bg-blue-200 px-[15px] py-[5px] text-black text-[20px] leading-[28px] font-bold rounded-[8px]">
                            About Boardzie estimates
                          </div>
                          <div className="grid grid-cols-3 gap-[5px] max-md:grid-cols-2 max-sm:grid-cols-1">
                            {boardZieEstimates?.map((point, index) => (
                              <div
                                className="py-[20px] px-[20px] flex items-center justify-center bg-[#f2f2f2] rounded-[6px] font-bold text-center"
                                key={`boardzie-estimated-point-${index + 1}`}
                              >
                                {point}
                              </div>
                            ))}
                          </div>
                        </div> */}
                        <div className="border w-full my-[15px]" />
                        <div className="flex flex-col gap-[5px]">
                          <div className="text-[35px] leading-[45px] font-black text-black">
                            About this sign
                          </div>
                          {/* <div className="w-max py-[5px] px-[14px] flex items-center justify-center bg-[#f2f2f2] rounded-[6px] font-bold text-center uppercase text-gray-700">Panoramic Ocean Views</div> */}
                          <div className="">
                            {/* {selectedBillboard?.description} */}
                            <DescriptionExpand
                              selectedBillboard={selectedBillboard}
                              roadWay={selectedBillboard?.location?.roadway}
                              text={selectedBillboard?.description}
                            />
                          </div>
                        </div>
                        <div className="text-[18px] leading-[26px] text-black flex items-center gap-[14px] max-miniMobile:flex-col max-miniMobile:!items-start">
                          <div className="flex items-center gap-[5px]">
                            <span className="font-medium">
                              {getDaysSince(selectedBillboard?.createdAt)}
                            </span>
                            <span className="text-gray-600">on</span>
                            <span className="font-medium">Boardzie</span>
                          </div>
                          <div className="flex items-center gap-[5px]">
                            <span className="">
                              {selectedBillboard?.viewsCount ?? 0}
                            </span>
                            <span className="font-medium border-b border-dashed text-gray-600 border-gray-600">
                              views
                            </span>
                          </div>
                          <div className="text-gray-600 max-miniMobile:!hidden">
                            |
                          </div>
                          <div className="flex items-center gap-[5px]">
                            <span className="">
                              {selectedBillboard?.likeCount}
                            </span>
                            <span className="font-medium border-b border-dashed text-gray-600 border-gray-600">
                              saves
                            </span>
                          </div>
                        </div>
                        <div className="text-[16px] leading-[22px] text-gray-600">
                          <div>
                            Boardzie last checked:{" "}
                            {getDaysSince(selectedBillboard?.owner?.lastSeen)}{" "}
                            ago
                          </div>
                          <div>
                            Listing updated:{" "}
                            {formatDate(selectedBillboard?.updatedAt)} at{" "}
                            {formatTime(selectedBillboard?.updatedAt)}
                          </div>
                          <div className="mt-[6px] flex items-center gap-[3px]">
                            <div>Listed by:</div>
                            <div>
                              {selectedBillboard?.uploadedBy == "Admin"
                                ? "Boardzie"
                                : selectedBillboard?.owner?.name}
                              {selectedBillboard?.owner?.companyName
                                ? " | " + selectedBillboard?.owner?.companyName
                                : ""}
                            </div>
                            <div></div>
                          </div>
                        </div>
                        {isLoaded && position && (
                          <div className={`w-full`}>
                            <GoogleMap
                              mapContainerStyle={mapContainerStyle}
                              // defaultCenter={defaultCenter}
                              zoom={12}
                              center={{
                                lat: position[1],
                                lng: position[0],
                              }}
                              options={{
                                gestureHandling: isMax768 ? "greedy" : "auto",
                                zoomControl: true,
                              }}
                              onLoad={handleMapLoad}
                              onIdle={handleMapIdle}
                            >
                              {position && position.length > 0 && (
                                <Marker
                                  key={selectedBillboard?._id}
                                  position={{
                                    lat: position[1],
                                    lng: position[0],
                                  }}
                                  icon={{
                                    url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
                                  }}
                                />
                              )}
                            </GoogleMap>
                          </div>
                        )}
                        {selectedBillboard?.areaStats && (
                          <>
                            <div className="border w-full my-[15px]" />
                            <div className="flex flex-col gap-[20px]">
                              <div className="text-[30px] leading-[40px] font-black text-black">
                                Demographics
                              </div>
                              <div className="flex flex-col 3xl:flex-row lg:justify-between">
                                <div className="flex items-center w-full lg:w-auto">
                                  <img
                                    src="/img/icons/demographic.png"
                                    className="w-[250px] hidden lg:block"
                                  />
                                  <div className="w-full lg:w-auto">
                                    {/* Large screen table (4 columns) */}
                                    <table className="hidden lg:table table-auto border border-gray-300 text-sm w-full">
                                      <tbody className="text-[16px]">
                                        <tr className="border-b border-gray-300 ">
                                          <th className="text-left px-3 py-1 lg:min-w-60 font-medium border-r border-gray-300">
                                            Population
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .population
                                            }
                                          </td>
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Married
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .marriedPercent
                                            }
                                            %
                                          </td>
                                        </tr>
                                        <tr className="border-b border-gray-300">
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Average Age
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .ageMedian
                                            }
                                          </td>
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Men
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .malePercent
                                            }
                                            %
                                          </td>
                                        </tr>
                                        <tr className="border-b border-gray-300">
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Average Household Size
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .familySize
                                            }
                                          </td>
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Female
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .femalePercent
                                            }
                                            %
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>

                                    {/* Mobile screen table (2 columns) */}
                                    <div className="lg:hidden grid grid-cols-2 gap-2 border border-gray-300 text-sm text-[16px] w-full p-2">
                                      <div className="font-medium border-b border-gray-300">
                                        Population
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {selectedBillboard.areaStats.population}
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Married
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {
                                          selectedBillboard.areaStats
                                            .marriedPercent
                                        }
                                        %
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Average Age
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {selectedBillboard.areaStats.ageMedian}
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Men
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {
                                          selectedBillboard.areaStats
                                            .malePercent
                                        }
                                        %
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Average Household Size
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {selectedBillboard.areaStats.familySize}
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Female
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {
                                          selectedBillboard.areaStats
                                            .femalePercent
                                        }
                                        %
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <DemographicSection
                                    areaStats={selectedBillboard?.areaStats}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="border w-full my-[15px]" />
                            <div className="flex flex-col gap-[20px]">
                              <div className="text-[30px] leading-[40px] font-black text-black">
                                Economics
                              </div>
                              <div className="flex flex-col lg:flex-row justify-between">
                                <div className="flex items-center">
                                  <img
                                    className="w-[250px] hidden lg:block"
                                    src="/img/icons/economic.png"
                                    alt=""
                                  />
                                  <div className="w-full">
                                    {/* Large screen table (4 columns) */}
                                    <table className="hidden lg:table table-auto border border-gray-300 w-full text-sm">
                                      <tbody className="text-[16px]">
                                        <tr className="border-b border-gray-300">
                                          <th className="text-left px-3 lg:min-w-60 py-1 font-medium border-r border-gray-300">
                                            Market
                                          </th>
                                          <td className="px-3 py-1">
                                            {selectedBillboard.areaStats.market}
                                          </td>
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Home Ownership
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .homeOwnership
                                            }
                                            %
                                          </td>
                                        </tr>
                                        <tr className="border-b border-gray-300">
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Household Income
                                          </th>
                                          <td className="px-3 py-1">
                                            $
                                            {
                                              selectedBillboard.areaStats
                                                .incomeHouseholdMedian
                                            }
                                          </td>
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Average Home Value
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .homeValueMedian
                                            }
                                          </td>
                                        </tr>
                                        <tr className="border-b border-gray-300">
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Unemployment Rate
                                          </th>
                                          <td className="px-3 py-1">
                                            {
                                              selectedBillboard.areaStats
                                                .unemploymentRate
                                            }
                                            %
                                          </td>
                                          <th className="text-left px-3 py-1 font-medium border border-gray-300">
                                            Average Rent
                                          </th>
                                          <td className="px-3 py-1">
                                            $
                                            {
                                              selectedBillboard.areaStats
                                                .rentMedian
                                            }
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>

                                    {/* Mobile screen (2-column layout) */}
                                    <div className="lg:hidden grid grid-cols-2 gap-2 border border-gray-300 text-sm text-[16px] w-full p-2">
                                      <div className="font-medium border-b border-gray-300">
                                        Market
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {selectedBillboard.areaStats.market}
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Home Ownership
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {
                                          selectedBillboard.areaStats
                                            .homeOwnership
                                        }
                                        %
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Household Income
                                      </div>
                                      <div className="border-b border-gray-300">
                                        $
                                        {
                                          selectedBillboard.areaStats
                                            .incomeHouseholdMedian
                                        }
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Average Home Value
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {
                                          selectedBillboard.areaStats
                                            .homeValueMedian
                                        }
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Unemployment Rate
                                      </div>
                                      <div className="border-b border-gray-300">
                                        {
                                          selectedBillboard.areaStats
                                            .unemploymentRate
                                        }
                                        %
                                      </div>

                                      <div className="font-medium border-b border-gray-300">
                                        Average Rent
                                      </div>
                                      <div className="border-b border-gray-300">
                                        $
                                        {selectedBillboard.areaStats.rentMedian}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="border w-full my-[15px]" />
                            <div className="flex flex-col gap-[20px]">
                              <div className="text-[30px] leading-[40px] font-black text-black">
                                City Preview
                              </div>
                              <div className="flex justify-between">
                                <div className="flex flex-col lg:flex-row items-center">
                                  <img
                                    className="!min-w-[250px] max-w-[250px]"
                                    src="/img/icons/City.png"
                                    alt=""
                                  />
                                  <div>
                                    {position && position.length > 0 && (
                                      <WikiPreview
                                        lat={position[1]}
                                        lng={position[0]}
                                      />
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                        {position && position.length > 0 && (
                          <div className="w-full">
                            <div className="text-[35px] !mb-4 leading-[45px] font-black text-black">
                              Nearby Billboards
                            </div>
                            <NearlyBillboards
                              lat={position[1]}
                              lng={position[0]}
                            />
                          </div>
                        )}
                      </div>

                      <div className="w-full lg:w-[300px] sticky bottom-0 lg:bottom-auto lg:top-28 shrink-0 flex flex-col gap-[20px]">
                        {user?.role !== "admin" &&
                          selectedBillboard?.uploadedBy == "Admin" && (
                            <div
                              onClick={() =>
                                selectedBillboard?.owner?._id &&
                                handleConverstationWithOwner(
                                  selectedBillboard?.owner?._id
                                )
                              }
                              className="border-2 bg-white rounded-[8px] p-[10px] cursor-pointer w-full"
                            >
                              <div className="rounded-[8px] w-full h-[50px] lg:h-[100px] text-[20px] lg:text-[30px] leading-[40px] font-bold text-white bg-blue-800 hover:bg-blue-900 duration-200 transition-colors flex items-center justify-center">
                                Contact Boardzie
                              </div>
                            </div>
                          )}
                        {selectedBillboard?.uploadedBy == "User" && (
                          <div
                            onClick={() =>
                              selectedBillboard?.owner?._id &&
                              handleConverstationWithOwner(
                                selectedBillboard?.owner?._id
                              )
                            }
                            className="border-2 rounded-[8px] p-[10px] cursor-pointer flex flex-col gap-[10px] items-center justify-center w-full"
                          >
                            {selectedBillboard?.owner?.userAvatar && (
                              <div className="border-[6px] border-gray-500 rounded-full w-[160px] h-[160px] relative shrink-0">
                                <Image
                                  src={selectedBillboard?.owner?.userAvatar}
                                  alt="user logo"
                                  width={150}
                                  height={150}
                                  className="w-[150px] h-[150px] object-cover object-center"
                                />
                              </div>
                            )}
                            <div className="w-full rounded-[8px] p-[14px] px-[20px] text-[20px] leading-[28px] font-bold text-white bg-blue-800 hover:bg-blue-900 duration-200 transition-colors flex items-center justify-center">
                              Chat now with {selectedBillboard?.owner?.name}
                            </div>
                          </div>
                        )}
                      </div>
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

const DescriptionExpand = ({
  text,
  maxLength = 500,
  selectedBillboard,
  roadWay,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  if (text?.length > 0) {
    return (
      <div className="flex flex-col gap-[10px]">
        <div className=" py-[15px] text-[16px] leading-[24px]">
          {isExpanded ? (
            <>
              This is a {selectedBillboard?.sqft} sqft{" "}
              {selectedBillboard?.mediaType} billboard located on {roadWay} in{" "}
              {selectedBillboard?.location?.city},{" "}
              {selectedBillboard?.location?.state}. Because this location comes
              from a public data source, that's all we know about this sign for
              now. Contact us today and our team will be able to assist you
              further.
            </>
          ) : text.length > maxLength ? (
            text.slice(0, maxLength) + "..."
          ) : (
            <>
              This is a {selectedBillboard?.sqft} sqft{" "}
              {selectedBillboard?.mediaType} billboard located on {roadWay} in{" "}
              {selectedBillboard?.location?.city},{" "}
              {selectedBillboard?.location?.state}. Because this location comes
              from a public data source, that's all we know about this sign for
              now. Contact us today and our team will be able to assist you
              further.
            </>
          )}
        </div>
        {text.length > maxLength && (
          <button
            onClick={toggleExpansion}
            className="text-blue-800 hover:underline cursor-pointer w-max flex items-center gap-[3px]"
          >
            <div>
              <MdKeyboardArrowDown
                size={35}
                className={`${
                  isExpanded ? "-rotate-180" : "rotate-0"
                } duration-200 transition-all`}
              />
            </div>
            <div className="text-[20px] font-semibold">
              {isExpanded ? "Show less" : "Show more"}
            </div>
          </button>
        )}
      </div>
    );
  } else {
    return (
      <div className=" py-[15px] text-[16px] leading-[24px]">
        This is a {selectedBillboard?.sqft}sqft {selectedBillboard?.mediaType}{" "}
        billboard located on {roadWay} in {selectedBillboard?.location?.city},{" "}
        {selectedBillboard?.location?.state}. Because this location comes from a
        public data source, that's all we know about this sign for now. Contact
        us today and our team will be able to assist you further.
      </div>
    );
  }
};
