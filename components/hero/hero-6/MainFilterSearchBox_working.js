import { useState } from "react";
import Search_form from "./Search_form";
import { useEffect } from "react";
import LocationSelector from "../../common/LocationSelector";
export default function App({ locale }) {
  const [show_form, setShowForm] = useState(false);
  const [rph, removePlaceholder] = useState(true);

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
  return (
    <div
      onMouseEnter={() => {
        showComp();
      }}
      className="relative h-[20rem] mb-32 lg:h-[10rem]"
    >
      <div className="absolute w-full">
        <div className=" w-full  mx-auto gap-2 md:w-[38rem] lg:w-[57rem] flex flex-col md:flex-row bg-white -300 p-4 rounded-lg ">
          <div className="bg-white gap-2 w-full">
            <LocationSelector
              className={
                "p-2 bg-gray-200 border-2 border-gray-400 h-10 rounded-lg w-full"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
