import Image from 'next/image';
import React from 'react';
import { BsGrid1X2 } from 'react-icons/bs';

interface DynamicImageGridProps {
    images: string[];
    onShowMore?: () => void;
    status: "Available" | "Booked" | "Sold"
}

export default function DynamicImageGrid({ images, onShowMore, status }: DynamicImageGridProps) {
    const count = images.length;
    const moreCount = count - 5;

    if (count === 0) return null;

    return (
        <div className="w-full flex flex-row flex-nowrap gap-2 relative h-[400px] max-h-[400px] rounded-[14px] overflow-hidden">
            <div className='absolute z-40 top-3 left-3 bg-white shadow-sm text-black text-sm font-semibold px-[15px] py-[4px] rounded-[3px] flex items-center gap-[6px]'>
                <div className={`w-[9px] h-[9px] shrink-0 ${status === "Available" ? "bg-green-500" : status === "Booked" ? "bg-yellow-500" : "bg-red-500"} rounded-full`} />
                <div>{status}</div>
            </div>
            {count === 1 && (
                <div className="flex-1 h-full relative group cursor-pointer">
                    <Image
                        src={images[0]}
                        alt="image-0"
                        width={800}
                        height={400}
                        className="w-full h-full object-cover "
                    />
                    <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                </div>
            )}

            {count === 2 &&
                images.map((src, i) => (
                    <div key={i} className="basis-1/2 flex-shrink h-full relative group cursor-pointer">
                        <Image
                            src={src}
                            alt={`image-${i}`}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover "
                        />
                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                    </div>
                ))}

            {count === 3 && (
                <>
                    <div className="basis-[70%] flex-shrink h-full relative group cursor-pointer">
                        <Image
                            src={images[0]}
                            alt="image-0"
                            width={700}
                            height={400}
                            className="w-full h-full object-cover "
                        />
                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                    </div>
                    <div className="basis-[30%] flex flex-col gap-2 flex-shrink h-full">
                        {[images[1], images[2]].map((src, j) => (
                            <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                <Image
                                    src={src}
                                    alt={`image-${j + 1}`}
                                    width={300}
                                    height={195}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                        ))}
                    </div>
                </>
            )}

            {count === 4 && (
                <>
                    <div className="basis-1/2 flex-shrink h-full relative group cursor-pointer">
                        <Image
                            src={images[0]}
                            alt="image-0"
                            width={600}
                            height={400}
                            className="w-full h-full object-cover "
                        />
                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                    </div>
                    <div className="basis-1/4 flex-shrink flex flex-col gap-2 h-full">
                        {[images[1]].map((src, j) => (
                            <div key={j} className="flex-1 h-full relative group cursor-pointer">
                                <Image
                                    src={src}
                                    alt={`image-${j + 1}`}
                                    width={300}
                                    height={195}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                        ))}
                    </div>
                    <div className="basis-1/4 flex flex-col gap-2 flex-shrink h-full">
                        {[images[2], images[3]].map((src, j) => (
                            <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                <Image
                                    src={src}
                                    alt={`image-${j + 2}`}
                                    width={300}
                                    height={195}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                        ))}
                    </div>
                </>
            )}

            {count >= 5 && (
                <>
                    <div className="basis-1/2 flex-shrink h-full relative group cursor-pointer">
                        <Image
                            src={images[0]}
                            alt="image-0"
                            width={600}
                            height={400}
                            className="w-full h-full object-cover "
                        />
                        <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                    </div>
                    <div className="basis-1/4 flex flex-col gap-2 flex-shrink h-full">
                        {[images[1], images[2]].map((src, j) => (
                            <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                <Image
                                    src={src}
                                    alt={`image-${j + 2}`}
                                    width={300}
                                    height={195}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                        ))}
                    </div>
                    <div className="basis-1/4 flex flex-col gap-2 flex-shrink h-full">
                        {[images[3], images[4]].map((src, j) => (
                            <div key={j} className="flex-1 h-1/2 relative group cursor-pointer">
                                <Image
                                    src={src}
                                    alt={`image-${j + 2}`}
                                    width={300}
                                    height={195}
                                    className="w-full h-full object-cover "
                                />
                                <div className="absolute top-0 w-full h-full group-hover:bg-black/30 duration-200 transition-all" />
                            </div>
                        ))}
                    </div>
                    {moreCount > 0 && (
                        <button
                            onClick={onShowMore}
                            className="absolute bottom-3 right-3 bg-white shadow-sm text-black text-sm px-[15px] py-[6px] rounded-[3px] flex items-center gap-[8px]"
                        >
                            <BsGrid1X2 />
                            <span className="font-semibold">See all {count} photos</span>
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

