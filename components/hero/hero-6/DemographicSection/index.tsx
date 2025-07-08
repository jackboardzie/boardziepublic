"use client";
import { AreaStats } from "@/types/Billboard";
import React from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, Legend
} from "recharts";
import { useMediaQuery } from "react-responsive"

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#8dd1e1', '#a4de6c', '#d0ed57', '#d0edcf'];

// Utility: Format number as percentage
const formatPercent = (value: number) => `${value.toFixed(1)}%`;

export default function DemographicSection({ areaStats }: { areaStats: AreaStats }) {
    if (!areaStats) return null;
    const isMax1024 = useMediaQuery({ maxWidth: 1024 })
    const isMax628 = useMediaQuery({ maxWidth: 628 })

    const {
        incomeHouseholdMedian,
        ageMedian,
        avgEducationLevelClgOrAbove,
        rentMedian,
        familySize,
        laborForceParticipation,
        unemploymentRate,
        malePercent,
        femalePercent,
        marriedPercent,
        raceWhite,
        raceBlack,
        raceAsian,
        raceHisp,
        raceNative,
        racePacific,
        raceOther,
        raceMultiple,
        areaDevelopment,
        lifeStyleSegment,
        market,
        homeOwnership,
        population,
        density,
        homeValueMedian
    } = areaStats;

    const statsData = [
        { name: "Avg Age", value: ageMedian, unit: 'years' },
        { name: "Avg Family Size", value: familySize, unit: undefined },
        { name: "Home Ownership", value: homeOwnership, unit: '%' },
        { name: "Labor Force Participation", value: laborForceParticipation, unit: '%' },
        { name: "Unemployment Rate", value: unemploymentRate, unit: '%' },
        { name: "Avg Education College", value: avgEducationLevelClgOrAbove, unit: '%' },
        { name: "Avg Household Income", value: incomeHouseholdMedian, unit: '$' },
        { name: "Avg Home Worth", value: homeValueMedian, unit: '$' },
        { name: "Avg Home Rent", value: rentMedian, unit: '$' },
        { name: "population", value: population, unit: undefined },
        { name: "Density", value: density, unit: undefined },
        { name: "Male", value: malePercent, unit: '%' },
        { name: "Female", value: femalePercent, unit: '%' },
        { name: "Married", value: marriedPercent, unit: '%' },
        { name: "Market", value: market, unit: undefined },
        { name: "Area Type", value: areaDevelopment, unit: undefined },
        { name: "Lifestyle Segment", value: lifeStyleSegment, unit: undefined },
    ].filter(d => d.value !== undefined);

    const raceData = [
        { name: "White", value: raceWhite, colorCode: '#8884d8' },
        { name: "Black", value: raceBlack, colorCode: '#82ca9d' },
        { name: "Asian", value: raceAsian, colorCode: '#ffc658' },
        { name: "Native", value: raceNative, colorCode: '#ff8042' },
        { name: "Pacific", value: racePacific, colorCode: '#8dd1e1' },
        { name: "Hispanic", value: raceHisp?.toFixed(1), colorCode: '#c4b4ff' },
        { name: "Other", value: raceOther, colorCode: '#a4de6c' },
        { name: "Multiple", value: raceMultiple, colorCode: '#d0ed57' }
    ].filter(d => d.value !== undefined);

    return (
        <div className="rounded-xl p-4 space-y-6 flex flex-col gap-[30px] max-mobile:gap-[20px] max-mobile:!p-2">
            {/* <div className="flex flex-col">
                <div className="w-full h-[60px] flex-center text-[20px] leading-[30px] font-bold border !border-b-0 bg-gray-100 rounded-[10px_10px_0px_0px] overflow-hidden">Statistics</div>
                <div className="grid grid-cols-2 w-full border rounded-[0px_0px_10px_10px] overflow-hidden max-md:!grid-cols-1">
                    {statsData?.length > 0 && statsData?.map((stats, i) => {
                        const isEven = (i + 1) % 2 == 0
                        const isLastPair = i + 1 === statsData?.length
                        const isSecondLast = i === statsData.length - 2;
                        const isSecondLastInLastRow = (statsData.length % 2 === 0) && isSecondLast;
                        return (
                            <div key={`${i + 1}-${stats?.name}`} className={`grid grid-cols-2 text-[16px] leading-[24px] max-350:!grid-cols-1`}>
                                <div className={`font-medium bg-gray-100 px-[20px] py-[10px] flex-center text-center border-r ${isLastPair || isSecondLastInLastRow ? "max-350:border-b" : "border-b"} `}>{stats?.name}</div>
                                <div className={`px-[20px] py-[10px] capitalize flex-center text-center gap-[2px] ${isEven ? "" : "border-r max-md:!border-r-0"} ${isLastPair || isSecondLastInLastRow ? "" : "border-b"} `}>
                                    {stats?.unit == '$' && <span className="font-medium">$</span>}{stats?.value} {stats?.unit !== '$' && <span className="font-medium !lowercase">{stats?.unit}</span>}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div> */}
            {/* Racial Composition */}
            {
                raceData.length > 0 && (
                    <div className="flex flex-col gap-[2px] rounded-[10px]">
                        {/* <div className="text-[20px] leading-[30px] font-bold">Race Graph</div> */}
                        <div className="w-full lg:w-max flex items-center gap-[40px] max-md:flex-col max-md:!items-start">
                            <ResponsiveContainer className={`!h-[200px] w-full lg:!w-[190px] max-w-[600px]`}>
                                <PieChart>
                                    <Pie
                                        data={raceData}
                                        dataKey="value"
                                        nameKey="name"
                                        outerRadius={80}
                                        innerRadius={60}
                                        fontSize={isMax628 ? 12 : 14}
                                    >
                                        {raceData.map((r, i) => (
                                            <Cell key={i} fill={r?.colorCode} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="flex flex-col justify-center max-md:items-center max-md:w-full">
                                <div className="grid grid-cols-2 gap-[10px] gap-x-[20px] w-[300px] max-md:grid-cols-3 max-md:!w-full max-mobile:grid-cols-2 max-350:grid-cols-1">
                                    {raceData?.map((d, idx) => (
                                        <div key={`${d?.name}-${idx}`} className="flex items-center gap-[10px]">
                                            <div style={{ backgroundColor: d?.colorCode}} className={`w-[10px] h-[10px] rounded-full shrink-0`} />
                                            <div className={`text-[16px] left-[20px] text-black font-medium flex items-center gap-[5px]`}>
                                                <span>{d?.name}:</span>
                                                <span>{d?.value}%</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }

        </div >
    );
}
