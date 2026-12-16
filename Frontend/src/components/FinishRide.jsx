import { Link } from 'react-router-dom'

function FinishRide({ setFinishRidePanel }) {
    return (
        <div className="relative bg-white p-3 pt-2 max-w-md mx-auto">
            {/* Drawer Handle / Close Button */}
            <div className="flex justify-center w-full absolute -top-5 left-0">
                <button
                    onClick={() => { setFinishRidePanel(false) }}
                    className="bg-white p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <i className="text-3xl w-10 ri-arrow-down-s-line block"></i>
                </button>
            </div>

            <h3 className="text-2xl font-extrabold text-gray-900 mb-4 mt-8">Finish this Ride</h3>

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
                        <div className="h-10 w-10  rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <i className="text-lg ri-bank-card-fill "></i>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900">₹193.20</h3>
                            <p className="text-xs font-medium text-gray-500">Cash / UPI Payment</p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="w-full space-y-2 mt-4">
                    <Link
                        to="/captain/home"
                        className="w-full flex justify-center items-center bg-black text-white font-bold mb-3 py-3 rounded-xl text-base active:scale-[0.98] transition-all duration-200 shadow-md"
                    >
                        Complete ride
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default FinishRide