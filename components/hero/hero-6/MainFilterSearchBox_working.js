import { useState } from "react";
import Search_form from "./Search_form";
import { useEffect } from "react";
import LocationSelector from "../../common/LocationSelector";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import PrimaryButton from "@/components/Buttons/PrimaryButton";
import useNearestBillboards from "@/hooks/useNearestBillboards";
export default function App({ locale }) {
  const [show_form, setShowForm] = useState(false);
  const [rph, removePlaceholder] = useState(true);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const { billboards } = useNearestBillboards()
  const router = useRouter()

  useEffect(() => {
    setTimeout(() => {
      showComp();
    }, [100]);
  }, []);

  function showComp(e) {
    setShowForm(true);
    setTimeout(() => {
      removePlaceholder(false);
    }, 8500);
  }

  // pass this into your LocationSelector
  const onPlaceSelect = (place) => {
    if (!place.geometry?.location || !place.place_id) {
      toast.error("Could not read location");
      return;
    }
    setSelectedPlace({
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng(),
      placeId: place.place_id,
    });
  };


  const handleGoClick = async () => {
    if (!selectedPlace) {
      toast.error("Please select a location first.");
      return;
    }
    const { lat, lng, placeId } = selectedPlace;

    router.push(
      `/search?location=${lat},${lng}&zoom=5&placeId=${placeId}`
    );
  };

  const handleExploreClick = async () => {
    if (!billboards.length) {
      toast.error("No billboards to explore.");
      return;
    }
    let randomNumber = Math.floor(Math.random() * billboards.length)
    router.push(billboards[randomNumber]?.link);
  };



  return (
    <div
      onMouseEnter={() => {
        showComp();
      }}
      className="relative h-[20rem] mb-32 lg:h-[10rem]"
    >
      <div className="absolute w-full">
        <div className=" w-full  mx-auto gap-2 md:w-[38rem] lg:w-[57rem] flex flex-col items-center p-4 ">
          <div className="bg-white gap-2 w-full">
            <LocationSelector
              onPlaceSelect={onPlaceSelect}
              // className={
              //   // "p-2 bg-gray-200 border-2 border-gray-400 h-10 rounded-lg w-full"
              // }
            />
          </div>
          <div className="flex items-center justify-center gap-[10px]">
            <PrimaryButton title="Go!" type="button" onClick={handleGoClick} className="w-[110px] h-max px-[14px] py-[5px]" />
            {/* <PrimaryButton title="Random" type="button" onClick={handleExploreClick} className="w-[110px] h-max px-[14px] py-[5px]" /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
