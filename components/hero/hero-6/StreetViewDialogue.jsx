import React, { useEffect, useRef } from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/Button";

export default function StreetViewDialogue({
  isDialogOpen,
  setIsDialogOpen,
  selectedBillboard,
}) {
  //   const [isDialogOpen, setIsDialogOpen] = useState(false);
  //   const [streetViewCoordinates, setStreetViewCoordinates] = useState(null);
  const streetViewRef = useRef(null);

  useEffect(() => {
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
  
  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <h2 className="text-lg font-semibold">Street View</h2>
          <div id="street-view" className="w-full h-[400px] bg-gray-200"></div>
          <button
            style={{ border: "2px solid #3b82f6" }}
            className="border-2 rounded-lg text-blue-500 p-2 font-bold "
          >
            Next Step
          </button>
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
