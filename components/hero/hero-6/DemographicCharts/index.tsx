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

export default function DemographicChart({ areaStats }: { areaStats: AreaStats }) {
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

    const DemographicsChart = [
        { name: "Avg Age", value: ageMedian },
        { name: "Avg Family Size", value: familySize },
        { name: "Home Ownership", value: homeOwnership },
        { name: "Labor Force Participation", value: laborForceParticipation },
        { name: "Unemployment Rate", value: unemploymentRate },
        { name: "Avg Education College", value: avgEducationLevelClgOrAbove },
    ].filter(d => d.value !== undefined);

    const socioeconomicIndicatorsChart = [
        { name: "Avg Household Income", value: incomeHouseholdMedian },
        { name: "Avg Home Worth", value: homeValueMedian },
        { name: "Avg Home Rent", value: rentMedian },
        { name: "population", value: population },
        { name: "Density", value: density },

    ].filter(d => d.value !== undefined);

    const raceData = [
        { name: "White", value: raceWhite },
        { name: "Black", value: raceBlack },
        { name: "Asian", value: raceAsian },
        { name: "Native", value: raceNative },
        { name: "Pacific", value: racePacific },
        { name: "Other", value: raceOther },
        { name: "Multiple", value: raceMultiple }
    ].filter(d => d.value !== undefined);

    const genderData = [
        { name: "Male %", value: malePercent },
        { name: "Female %", value: femalePercent },
        { name: "Married %", value: marriedPercent }
    ].filter(d => d.value !== undefined);

    return (
        <div className="rounded-xl shadow-md p-4 border space-y-6">
            <div>
                <h2 className="text-xl font-semibold">Market: {market}</h2>
                <div className="text-sm text-gray-600">
                    Area Type: <strong>{areaDevelopment}</strong>
                </div>
                <div className="text-sm text-gray-600">
                    Lifestyle Segment: <strong>{lifeStyleSegment}</strong>
                </div>
            </div>

            {/* areaWorth Metrics */}
            <div className="w-full h-72">
                <ResponsiveContainer>
                    <BarChart data={DemographicsChart}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8884d8" fontSize={isMax628 ? 12 : 14} barSize={isMax628 ? 30 : isMax1024 ? 50 : 80} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            {/* Main Metrics */}
            <div className="w-full h-72">
                <ResponsiveContainer>
                    <BarChart data={socioeconomicIndicatorsChart}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#8884d8" fontSize={isMax628 ? 12 : 14} barSize={isMax628 ? 30 : isMax1024 ? 50 : 80} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            {/* Racial Composition */}
            {raceData.length > 0 && (
                <div className="w-full h-[50vw] max-h-[500px] max-lg:h-72">
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={raceData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={isMax628 ? 30 : isMax1024 ? 100 : 160}
                                fontSize={isMax628 ? 12 : 14}
                                // paddingAngle={2}
                                label
                            >
                                {raceData.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                            <Legend />
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Gender & Marital Status */}
            {genderData.length > 0 && (
                <div className="w-full h-60">
                    <ResponsiveContainer>
                        <BarChart data={genderData}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value) => formatPercent(value as number)} />
                            <Bar dataKey="value" fill="#82ca9d" fontSize={isMax628 ? 12 : 14} barSize={isMax1024 ? 50 : 80} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}


        </div>
    );
}
