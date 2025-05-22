import { BillboardExtendTypes } from "@/types/Billboard";
import React from "react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Image from "next/image";
import SingleBox from "../SingleBox";
import { parseDimensionPart } from "@/utils";
import { formatWithCommas } from "@/utils";
const SimilarBillboardsModel = ({
  isOpen,
  setIsOpen,
  similarBillboards,
  selectedBillboard,
  handleSidebarClick,
  handleInfoWindowClick,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  similarBillboards: BillboardExtendTypes[] | [];
  selectedBillboard: BillboardExtendTypes;
  handleSidebarClick: (billboard: any) => void;
  handleInfoWindowClick: () => void;
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="w-[90vw] max-w-[1100px] h-[90vh] max-h-[800px] flex flex-col gap-[10px] overflow-y-auto !p-0 !rounded-[12px] max-xl:max-w-[800px]">
        <div className="pt-[60px] w-full h-max">
          <div className="border" />
          <div className="p-[24px] !pt-[16px] bg-[#f6f6fa] flex flex-col gap-[10px]">
            <div className="text-[20px] leading-[26px] font-bold text-black">
              {similarBillboards?.length} more billboads like this
            </div>
            <div className="flex items-center gap-[8px] max-miniMobile:flex-col max-miniMobile:!items-start">
              <div className="w-[120px] h-[80px] shrink-0 rounded-[4px] overflow-hidden">
                {selectedBillboard?.images?.length == 0 ? (
                  <Image
                    src={`https://maps.googleapis.com/maps/api/streetview?size=340x180&location=${selectedBillboard?.location?.coordinates[1]},${selectedBillboard?.location?.coordinates[0]}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}`}
                    alt={selectedBillboard?.title}
                    width={120}
                    height={80}
                    className="w-[120px] h-[80px] object-cover object-center"
                  />
                ) : (
                  <Image
                    src={selectedBillboard?.images[0]?.url}
                    alt={selectedBillboard?.title}
                    width={120}
                    height={80}
                    className="w-[120px] h-[80px] object-cover object-center"
                  />
                )}
              </div>
              <div>
                <div className="text-[20px] left-[30px] font-bold text-black">
                  {selectedBillboard?.price > 0
                    ? `$${formatWithCommas(selectedBillboard?.price)}${
                        selectedBillboard?.listingType == "Rent" ? "/month" : ""
                      }${
                        selectedBillboard?.uploadedBy == "Admin" ? " est." : ""
                      }`
                    : "Call for Price"}
                </div>
                <div className="text-[14px] left-[20px] flex items-center gap-[4px] max-miniMobile:flex-col max-miniMobile:!items-start">
                  {selectedBillboard?.size ? (
                    <span>
                      {(() => {
                        const width = parseDimensionPart(
                          selectedBillboard?.size?.width
                        );
                        const height = parseDimensionPart(
                          selectedBillboard?.size?.height
                        );
                        return `${(width * height).toFixed(0)} sqft`;
                      })()}
                    </span>
                  ) : (
                    ""
                  )}
                  <span>
                    {selectedBillboard?.listingType == "Rent"
                      ? "Billboard For Rent"
                      : "Billboard For Sale"}
                  </span>
                </div>
                <div className="text-[14px] left-[20px]">
                  {selectedBillboard?.location?.address
                    ? selectedBillboard?.location?.address
                        .split(",")
                        .slice(0, -1)
                        .join(" ,")
                    : `${selectedBillboard?.location?.city}, ${selectedBillboard?.location?.state}`}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-start gap-[15px] flex-wrap p-[10px] pl-[20px] max-xl:!justify-center">
          {similarBillboards &&
            similarBillboards?.length > 0 &&
            similarBillboards?.map((smB: BillboardExtendTypes) => (
              <SingleBox
                key={smB?._id}
                billboard={smB}
                handleSidebarClick={handleSidebarClick}
                handleInfoWindowClick={handleInfoWindowClick}
                isSimilarBillboardBox={true}
                setIsCompare={undefined}
                setSelectedBillboardsForComparison={undefined}
                selectedBillboardsForComparison={undefined}
              />
            ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SimilarBillboardsModel;
