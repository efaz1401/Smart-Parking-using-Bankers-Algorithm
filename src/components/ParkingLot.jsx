import { Badge } from "@/components/ui/badge";
import { CarFront, EvCharger, ParkingCircle, Truck } from "lucide-react";

const ParkingLot = () => {
    const slots = [
        { id: "C1", type: "compact", occupied: false },
        { id: "C2", type: "compact", occupied: false },
        { id: "C3", type: "compact", occupied: false },
        { id: "C4", type: "compact", occupied: false },

        { id: "L1", type: "large", occupied: false },
        { id: "L2", type: "large", occupied: false },
        { id: "L3", type: "large", occupied: false },

        { id: "E1", type: "ev", occupied: false },
        { id: "E2", type: "ev", occupied: false },
        { id: "E3", type: "ev", occupied: false },
    ];

    const getSlotStyle = (type) => {
        switch (type) {
            case "compact":
                return {
                    bg: "bg-indigo-50",
                    border: "border-indigo-200",
                    text: "text-indigo-600",
                    icon: <CarFront size={24} />,
                };

            case "large":
                return {
                    bg: "bg-emerald-50",
                    border: "border-emerald-200",
                    text: "text-emerald-600",
                    icon: <Truck size={24} />,
                };

            case "ev":
                return {
                    bg: "bg-amber-50",
                    border: "border-amber-200",
                    text: "text-amber-600",
                    icon: <EvCharger size={24} />,
                };

            default:
                return {};
        }
    };

    return (
        <div className="bg-white rounded-xl h-full p-5 relative">

            <Badge className="absolute right-5 top-5">
                Parking Lot
            </Badge>

            <h2 className="text-lg font-bold text-slate-800">
                Resource Visualization
            </h2>

            <p className="text-sm text-slate-500 mb-6">
                10 Parking Resources
            </p>

            <div className="grid grid-cols-5 gap-4">

                {slots.map((slot) => {

                    const style = getSlotStyle(slot.type);

                    return (
                        <div
                            key={slot.id}
                            className={`
                                h-24
                                rounded-xl
                                border-2
                                ${style.bg}
                                ${style.border}
                                flex
                                flex-col
                                justify-center
                                items-center
                                transition-all
                                hover:scale-105
                                cursor-pointer
                            `}
                        >

                            <div className={style.text}>
                                {style.icon}
                            </div>

                            <p className="font-semibold text-sm mt-2">
                                {slot.id}
                            </p>

                            <ParkingCircle
                                size={14}
                                className="text-slate-400 mt-1"
                            />

                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ParkingLot;