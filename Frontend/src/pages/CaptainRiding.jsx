import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState, useRef } from "react";
import FinishRide from "../components/FinishRide";


function CaptainRiding() {
    // for useState
    const [finishRidePanel, setFinishRidePanel] = useState(false);
    // for useRef
    const finishRidePanelRef = useRef(null);

    useGSAP(() => {
        if (finishRidePanel) {
            gsap.to(finishRidePanelRef.current, {
                height: "70%",
                padding: "1.5rem",
                duration: 0.5,
                ease: "power2.out",
            });
            gsap.to(finishRidePanelRef.current, {
                opacity: 1,
                pointerEvents: "auto",
                duration: 0.3,
            });
        } else {
            gsap.to(finishRidePanelRef.current, {
                height: "0%",
                padding: "0rem",
                duration: 0.5,
                ease: "power2.inOut",
            });
            gsap.to(finishRidePanelRef.current, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.2,
            });
        }
    }, [finishRidePanel]);

    return (
        <div className="h-screen relative overflow-hidden flex flex-col justify-between bg-black">
            {/* Header Logo */}
            <div className="fixed top-0 left-0 w-full flex justify-between items-center p-5 z-10 pointer-events-none">
                <img
                    className="w-16 opacity-90 drop-shadow-md"
                    src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
                    alt="Uber Logo"
                />
            </div>

            {/* Map View (90% height) */}
            <div className="h-[85%] w-full">
                <img
                    className="h-full w-full object-cover"
                    src="https://external-preview.redd.it/google-map-so-you-can-easily-find-the-nearest-privately-v0-hPwWHhD-1XKEUk6cNbOUctdKOsy9FJpR8mGQ4boxBFc.jpeg?auto=webp&s=ad6263aa83f12715b807cf753209236d19a251b9"
                    alt="Map View"
                />
            </div>

            {/* Bottom Action Bar (10% height - Dark Mode) */}
            <div className="h-[15%] bg-black text-white px-5 py-2 rounded-xl flex flex-col justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.3)] z-10">
                <button onClick={() => {
                    setFinishRidePanel(true)
                }} className="w-full flex justify-center text-gray-400 hover:text-white transition-colors">
                    <i className="font-bold text-2xl ri-arrow-up-wide-fill"></i>
                </button>

                <div className="flex items-center justify-between mb-6">
                    <h4 className="text-xl font-semibold tracking-tight">4.2 KM away</h4>
                    <button onClick={() => setFinishRidePanel(true)} className="bg-white text-black font-semibold px-6 py-2.5 rounded-xl text-sm active:scale-95 transition-all duration-200 shadow-sm">
                        Complete ride
                    </button>
                </div>
            </div>
            <div ref={finishRidePanelRef} className="fixed w-full z-30 bottom-0 px-4 py-3 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
                <FinishRide setFinishRidePanel={setFinishRidePanel} />
            </div>
        </div>
    )
}

export default CaptainRiding