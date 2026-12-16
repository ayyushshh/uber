import { Link } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePopup from '../components/RidePopup'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, useState } from 'react'
import ConfirmRidePopup from '../components/ConfirmRidePopup'

function CaptainDashboard() {
    const [pannelPopup, setPannelPopup] = useState(true);
    const [confirmRidePopup, setConfirmRidePopup] = useState(false);

    const pannelPopupRef = useRef(null);
    const confirmRidePopupRef = useRef(null);

    // Animations for RidePopup
    useGSAP(() => {
        if (pannelPopup) {
            gsap.to(pannelPopupRef.current, {
                height: "70%",
                padding: "1.5rem",
                duration: 0.5,
                ease: "power2.out",
            });
            gsap.to(pannelPopupRef.current, {
                opacity: 1,
                pointerEvents: "auto",
                duration: 0.3,
            });
        } else {
            gsap.to(pannelPopupRef.current, {
                height: "0%",
                padding: "0rem",
                duration: 0.5,
                ease: "power2.inOut",
            });
            gsap.to(pannelPopupRef.current, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.2,
            });
        }
    }, [pannelPopup]);

    // Animations for ConfirmRidePopup
    useGSAP(() => {
        if (confirmRidePopup) {
            gsap.to(confirmRidePopupRef.current, {
                height: "100%",
                padding: "1.5rem",
                duration: 0.5,
                ease: "power2.out",
            });
            gsap.to(confirmRidePopupRef.current, {
                opacity: 1,
                pointerEvents: "auto",
                duration: 0.3,
            });
        } else {
            gsap.to(confirmRidePopupRef.current, {
                height: "0%",
                padding: "0rem",
                duration: 0.5,
                ease: "power2.inOut",
            });
            gsap.to(confirmRidePopupRef.current, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.2,
            });
        }
    }, [confirmRidePopup]);

    return (
        <div className="h-screen flex flex-col relative">
            {/* Header with Uber logo */}
            {!confirmRidePopup && (
                <div className="absolute top-0 left-0 w-full flex justify-between items-center p-5 z-10">
                    <img
                        className="w-20 opacity-90"
                        src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
                        alt="Uber Logo"
                    />
                    <Link
                        to="/"
                        className="h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-md hover:bg-gray-100 transition"
                    >
                        <i className="text-lg font-medium ri-logout-box-r-line cursor-pointer"></i>
                    </Link>
                </div>
            )}

            {/* Map Section */}
            <div className="h-3/5">
                <img
                    className="h-full w-full object-cover"
                    src="https://external-preview.redd.it/google-map-so-you-can-easily-find-the-nearest-privately-v0-hPwWHhD-1XKEUk6cNbOUctdKOsy9FJpR8mGQ4boxBFc.jpeg?auto=webp&s=ad6263aa83f12715b807cf753209236d19a251b9"
                    alt="Map View"
                />
            </div>

            {/* Ride Details Section */}
            <div className="h-2/5 p-6 flex flex-col">
                <CaptainDetails />
            </div>

            {/* Ride Popup (partial screen) */}
            <div
                ref={pannelPopupRef}
                className="fixed w-full z-30 bottom-0 px-4 py-6 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
            >
                <RidePopup
                    setPannelPopup={setPannelPopup}
                    setConfirmRidePopup={setConfirmRidePopup}
                />
            </div>

            {/* Confirm Ride Popup (full screen) */}
            <div
                ref={confirmRidePopupRef}
                className="fixed w-full h-screen bottom-0 px-4 py-6 bg-white z-40"
            >
                <ConfirmRidePopup
                    setPannelPopup={setPannelPopup}
                    setConfirmRidePopup={setConfirmRidePopup}
                />
            </div>
        </div>
    )
}

export default CaptainDashboard
