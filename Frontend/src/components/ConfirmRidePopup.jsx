import { useState } from "react";
import { Link } from "react-router-dom";

function ConfirmRidePopup({ setPannelPopup, setConfirmRidePopup }) {
    const [otp, setOtp] = useState("");

    //two way binding
    function submitHandler(e) {
        e.preventDefaullt();

        setOtp("");
    }

    return (
        <div>
            <div className=" bg-white p-5 pt-2 mx-auto">

                <h3 className="text-2xl font-extrabold text-gray-900 mb-4 mt-2">Confirm the ride.</h3>

                {/* Passenger Card */}
                <div className="flex items-center justify-between bg-gray-100 p-3 rounded-2xl mb-4">
                    <div className="flex items-center gap-3">
                        <img
                            className="h-12 w-12 rounded-full object-cover"
                            src="https://t4.ftcdn.net/jpg/16/90/93/63/360_F_1690936360_j3C0S6h9mMYDVmezy3EOHkPakUZmjfxw.jpg"
                            alt="profile"
                        />
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 leading-tight">Jane</h2>
                        </div>
                    </div>
                    <span className="text-sm font-bold px-3 py-1 rounded-full">
                        2.2 KM
                    </span>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-full space-y-1">
                        {/* Pickup details */}
                        <div className="flex items-start gap-4 p-2 hover:bg-gray-50 rounded-xl transition-colors">
                            <div className="h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <i className="text-lg ri-map-pin-fill"></i>
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Pickup</p>
                                <h3 className="text-base font-bold text-gray-900 leading-snug">562/11-A</h3>
                                <p className="text-sm text-gray-500">Kamkariya Talab, Ahmedabad</p>
                            </div>
                        </div>

                        <div className="border-b border-gray-100 my-1 ml-14"></div>

                        {/* Destination Detail */}
                        <div className="flex items-start gap-4 p-2 hover:bg-gray-50 rounded-xl transition-colors">
                            <div className="h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <i className="text-lg ri-map-pin-user-fill"></i>
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Destination</p>
                                <h3 className="text-base font-bold text-gray-900 leading-snug">562/11-A</h3>
                                <p className="text-sm text-gray-500">Kamkariya Talab, Ahmedabad</p>
                            </div>
                        </div>

                        <div className="border-b border-gray-100 my-1 ml-14"></div>

                        {/* Payment Detail */}
                        <div className="flex items-start gap-4 p-2 hover:bg-gray-50 rounded-xl transition-colors">
                            <div className="h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <i className="text-lg ri-bank-card-fill"></i>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900">₹193.20</h3>
                                <p className="text-xs font-medium text-gray-500">Cash / UPI Payment</p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="w-full mt-8 gap-5 ">
                        <form onSubmit={submitHandler}>
                            <input
                                value={otp}
                                onChange={(e) => {
                                    setOtp(e.target.value)
                                }}
                                required
                                type="number"
                                placeholder="Enter OTP"
                                className="w-full px-4 py-3.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-base focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                            />
                            <Link
                                to={"/captain/riding"}
                                className="w-full flex justify-center items-center mt-3 bg-black text-white font-bold mb-3 py-3 rounded-xl text-base active:scale-[0.98] transition-all duration-200 shadow-md"
                            >
                                Confirm Ride
                            </Link>
                            <button
                                onClick={() => {
                                    setConfirmRidePopup(false);
                                    setPannelPopup(false);
                                }}
                                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl text-base active:scale-[0.98] transition-all duration-200"
                            >
                                Cancel Ride
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConfirmRidePopup