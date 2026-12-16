import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../components/LocationSearchPanel";
import InteractiveMap from "../components/UserLocationMap";
import VehiclePanel from "../components/VehiclePanel";
import ConfirmRide from "../components/ConfirmRide";
import LookingForCaptain from "../components/LookingForCaptain";
import WaitingForCaptain from "../components/WaitingForCaptain";

function Dashboard() {
    const [pickup, setPickup] = useState("");
    const [destination, setDestination] = useState("");
    const [click, setClick] = useState(false);
    const [vehiclePanel, setVehiclePanel] = useState(false);
    const [confirmRide, setConfirmRide] = useState(false);
    const [VehicleFound, setVehicleFound] = useState(false);
    const [waitingForDriver, setWaitingForDriver] = useState(false);

    const panelRef = useRef(null);
    const arrowRef = useRef(null);
    const vehiclePanelRef = useRef(null);
    const confirmRef = useRef(null);
    const vehicleFoundRef = useRef(null);
    const waitingForDriverRef = useRef(null);

    function handleSubmit(e) {
        e.preventDefault();
    }

    // Location Search Panel Animation
    useGSAP(() => {
        if (click) {
            gsap.to(panelRef.current, {
                height: "70%",
                padding: "1.5rem",
                duration: 0.5,
                ease: "power2.out",
            });
            gsap.to(arrowRef.current, {
                opacity: 1,
                pointerEvents: "auto",
                duration: 0.3,
            });
        } else {
            gsap.to(panelRef.current, {
                height: "0%",
                padding: "0rem",
                duration: 0.5,
                ease: "power2.inOut",
            });
            gsap.to(arrowRef.current, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.2,
            });
        }
    }, [click]);

    // Vehicle Panel Animation
    useGSAP(() => {
        if (vehiclePanel) {
            gsap.to(vehiclePanelRef.current, {
                y: "0%",
                duration: 0.4,
                ease: "power2.out"
            });
        } else {
            gsap.to(vehiclePanelRef.current, {
                y: "100%",
                duration: 0.4,
                ease: "power2.in"
            });
        }
    }, [vehiclePanel]);

    // Confirm Ride Animation
    useGSAP(() => {
        if (confirmRide) {
            gsap.to(confirmRef.current, {
                y: "0%",
                duration: 0.4,
                ease: "power2.out"
            });
        } else {
            gsap.to(confirmRef.current, {
                y: "100%",
                duration: 0.4,
                ease: "power2.in"
            });
        }
    }, [confirmRide]);

    //vehicleFound
    useGSAP(() => {
        if (VehicleFound) {
            gsap.to(vehicleFoundRef.current, {
                y: "0%",
                duration: 0.4,
                ease: "power2.out"
            });
        } else {
            gsap.to(vehicleFoundRef.current, {
                y: "100%",
                duration: 0.4,
                ease: "power2.in"
            });
        }
    }, [VehicleFound]);

    useGSAP(() => {
        if (waitingForDriver) {
            gsap.to(waitingForDriverRef.current, {
                y: "0%",
                duration: 0.4,
                ease: "power2.out"
            })
        } else {
            gsap.to(waitingForDriverRef.current, {
                y: "100%",
                duration: 0.4,
                ease: "power2.in"
            })
        }
    }, [waitingForDriver])

    return (
        <div className="h-screen w-full relative overflow-hidden bg-gray-100">
            {/* Brand Logo */}
            <img
                className="w-16 absolute top-5 left-5 z-20"
                src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
                alt="Uber Logo"
            />

            {/* Map Background */}
            <div
                onClick={() => {
                    setVehiclePanel(false);
                    setConfirmRide(false);
                    setClick(false);
                }}
                className="h-full w-full absolute inset-0 z-0 cursor-pointer"
            >
                <InteractiveMap />
            </div>

            {/* 1. Location Search Drawer */}
            <div className="flex flex-col justify-end h-screen absolute bottom-0 w-full z-10 pointer-events-none">
                <div className="bg-white p-6 relative pointer-events-auto rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] ring-1 ring-black/5 transition-all">
                    <button
                        type="button"
                        ref={arrowRef}
                        onClick={() => setClick(false)}
                        className="absolute opacity-0 top-5 right-5 text-2xl text-gray-600 hover:text-black cursor-pointer transition-colors"
                    >
                        <i className="ri-arrow-down-s-line"></i>
                    </button>

                    <h4 className="text-2xl font-bold text-gray-900 mb-4">Find a Trip</h4>

                    <form onSubmit={handleSubmit} className="relative">
                        <div className="line absolute h-16 w-1 top-[20%] left-[5%] bg-gray-800 rounded-full z-10"></div>
                        <div className="relative mb-3">
                            <input
                                className="bg-gray-50 border border-gray-200 pl-12 pr-4 py-3 text-base rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all shadow-sm"
                                type="text"
                                placeholder="Add a pick-up location"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                onClick={() => setClick(true)}
                            />
                        </div>
                        <div className="relative">
                            <input
                                className="bg-gray-50 border border-gray-200 pl-12 pr-4 py-3 text-base rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all shadow-sm"
                                type="text"
                                placeholder="Add a drop-off location"
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                                onClick={() => setClick(true)}
                            />
                        </div>
                    </form>
                </div>

                <div
                    ref={panelRef}
                    className="h-0 bg-white overflow-y-auto pointer-events-auto"
                >
                    <LocationSearchPanel setClick={setClick} setVehiclePanel={setVehiclePanel} />
                </div>
            </div>

            {/* 2. Choose Vehicle Drawer */}
            <div
                ref={vehiclePanelRef}
                className="fixed w-full z-20 bottom-0 px-4 py-6 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] translate-y-full ring-1 ring-black/5"
            >
                <VehiclePanel setConfirmRide={setConfirmRide} setVehiclePanel={setVehiclePanel} />
            </div>

            {/* 3. Confirm Ride Drawer */}
            <div
                ref={confirmRef}
                className="fixed w-full z-30 bottom-0 px-4 py-6 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] translate-y-full ring-1 ring-black/5"
            >
                <ConfirmRide setConfirmRide={setConfirmRide} setVehicleFound={setVehicleFound} />
            </div>

            {/* Driver confirmation */}
            <div ref={vehicleFoundRef}
                className="fixed w-full z-30 bottom-0 px-4 py-6 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] translate-y-full ring-1 ring-black/5"
            >
                <LookingForCaptain setVehicleFound={setVehicleFound} setVehiclePanel={setVehiclePanel} />
            </div>

            {/* Waiting For Driver */}
            <div ref={waitingForDriverRef}
                className="fixed w-full z-30 bottom-0 px-4 py-6 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
            >
                <WaitingForCaptain setWaitingForDriver={setWaitingForDriver} />
            </div>
        </div>
    );
}

export default Dashboard;