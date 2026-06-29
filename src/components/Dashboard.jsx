import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import AvailableSpots from "./AvailableSpots";
import VehicleQueue from "./VehicleQueue";
import BankersTable from "./BankersTable";
import ParkingLot from "./ParkingLot";
import SafeSequence from "./SafeSequence";
import { bankersAlgorithm } from "../algorithms/bankersAlgorithm";

const Dashboard = () => {
    const[result,setResult] = useState([])
    const [vehicles, setVehicles] = useState([
        {
            id: 1,
            name: "Car A",
            text_color: "#4F46E5",
            bg_color: "#C7D2FE",
            status: "Waiting",

            max: {
                c: 0,
                l: 0,
                e: 0,
            },

            allocation: {
                c: 1,
                l: 0,
                e: 1,
            },

            need: {
                c: 0,
                l: 2,
                e: 1,
            },
        },
        {
            id: 2,
            name: "Car B",
            text_color: "#059669",
            bg_color: "#c2fadd",
            status: "Waiting",

            max: {
                c: 0,
                l: 0,
                e: 0,
            },

            allocation: {
                c: 0,
                l: 1,
                e: 1,
            },

            need: {
                c: 0,
                l: 0,
                e: 0,
            },
        },
        {
            id: 3,
            name: "Car C",
            text_color: "#60A5FA",
            bg_color: "#C7D2FE",
            status: "Waiting",

            max: {
                c: 0,
                l: 0,
                e: 0,
            },

            allocation: {
                c: 1,
                l: 1,
                e: 1,
            },

            need: {
                c: 0,
                l: 0,
                e: 0,
            },
        },
        {
            id: 4,
            name: "Car D",
            text_color: "#D97706",
            bg_color: "#fef1be",
            status: "Waiting",

            max: {
                c: 0,
                l: 0,
                e: 0,
            },

            allocation: {
                c: 0,
                l: 1,
                e: 0,
            },

            need: {
                c: 0,
                l: 0,
                e: 0,
            },
        },
    ]);

    const [available, setAvailable] = useState({
        c: 1,
        l: 1,
        e: 1
    })


    const handleRun = () => {
        const output = bankersAlgorithm(vehicles, available);
        setResult(output);
    };
    // console.log(result)

    return (
        <div className="pt-[2.5rem] pb-2 grid grid-cols-12 grid-rows-12 h-full px-2">
            <div className="col-span-3 row-span-12 flex flex-col justify-between">
                <div className="h-[38%]">
                    <AvailableSpots available={available} />
                </div>

                <div className="h-[60%]">
                    <VehicleQueue
                        vehicles={vehicles}
                        setVehicles={setVehicles}
                    />
                </div>
            </div>

            <div className="col-span-6 row-span-12 flex flex-col justify-between">
                <div className="bg-amber-300 h-[40%] border">
                    {/* <ParkingLot /> */}
                </div>

                <div className="h-[60%] p-3">
                    <BankersTable vehicles={vehicles} />
                </div>
            </div>

            <div className="col-span-3 row-span-12">
                <div className="h-[40%]">
                    <SafeSequence result={result} />
                </div>
                <div className="h-[20%] mt-5 bg-white rounded-xl">
                    <Button onClick={handleRun}>Run</Button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;