import React, { useEffect, useRef, useState } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/Button";
import DialogHeader from "./StreetViewModal/Header";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { useMainContext } from "../../context/MainContext";
import { useBillboardHook } from "@/components/context/BillboardContext";

export default function StreetViewDialogue({
  isDialogOpen,
  setIsDialogOpen,
  selectedBillboard,
}) {
  const streetViewRef = useRef(null);
  const { likeBillboard } = useBillboardHook();
  const { user } = useAuth();
  const { useModal } = useMainContext();
  const [isLiked, setIsLiked] = useState(
    user?.likedBillboards?.includes(selectedBillboard?._id)
  );
  useEffect(() => {
    console.log("User is ", user);
    if (isDialogOpen && selectedBillboard) {
      const streetViewCoordinates = {
        lat: selectedBillboard.location.coordinates[1],
        lng: selectedBillboard.location.coordinates[0],
      };

      const streetViewService = new google.maps.StreetViewService();
      streetViewService.getPanorama(
        { location: streetViewCoordinates, radius: 50 },
        (data, status) => {
          console.log("Street View Status:", status);
          if (status === google.maps.StreetViewStatus.OK) {
            console.log("Street View Data:", data);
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

  const LikeBillbaords = async () => {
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

  useEffect(() => {
    if (user && selectedBillboard) {
      setIsLiked(user?.likedBillboards?.includes(selectedBillboard._id));
    }
  }, [user, selectedBillboard]);

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full max-w-[1200px] !rounded-none h-screen">
          <DialogHeader
            onClose={() => {
              setIsDialogOpen(false);
            }}
            likeLoc={LikeBillbaords}
            shareLoc={shareLoc}
            isLiked={isLiked}
          />
          <div id="street-view" className="w-full h-[400px] bg-gray-200"></div>
          <div className="w-full">
            <ul>
              <li className="font-semibold text-sm text-gray-600">
                State :{" "}
                <span className="font-normal">
                  {selectedBillboard?.location?.state}
                </span>
              </li>
              <li className="font-semibold text-sm text-gray-600">
                City :{" "}
                <span className="font-normal">
                  {selectedBillboard?.location?.city}
                </span>
              </li>
              <li className="font-semibold text-sm text-gray-600">
                Type :{" "}
                <span className="font-normal">
                  {selectedBillboard?.mediaType[0] || "N/A"}
                </span>
              </li>
              <li className="font-semibold text-sm text-gray-600">
                Roadway :{" "}
                <span className="font-normal">{"jack@boardzie.com"}</span>
              </li>
            </ul>
          </div>
          {/* <button
            style={{ border: "2px solid #3b82f6" }}
            className="border-2 rounded-lg text-blue-500 p-2 mt-0 h-fit font-bold "
          >
            Next Step
          </button> */}
          {/* <div className="flex justify-between mt-4">
            <Button
              onClick={() =>
                streetViewRef.current?.setPov({
                  heading: streetViewRef.current?.getPov().heading - 30,
                  pitch: 0,
                })
              }
            >
              ← Left
            </Button>
            <Button
              onClick={() =>
                streetViewRef.current?.setPov({
                  heading: streetViewRef.current?.getPov().heading + 30,
                  pitch: 0,
                })
              }
            >
              Right →
            </Button>
          </div> */}
        </DialogContent>
      </Dialog>
    </>
  );
}
