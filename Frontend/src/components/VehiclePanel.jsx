import React from 'react'

function VehiclePanel({ setConfirmRide, setVehiclePanel }) {
    return (
        <div className="relative">
            {/* Drawer Handle */}
            <div className="flex justify-center w-full absolute -top-7">
                <button onClick={() => setVehiclePanel(false)} className="text-gray-400 hover:text-gray-600">
                    <i className="text-3xl ri-arrow-down-wide-line cursor-pointer"></i>
                </button>
            </div>

            <h3 className="text-2xl font-bold mb-4 mt-2">Choose a Vehicle</h3>

            <div className="flex flex-col gap-3">
                {/* Car Selection */}
                <div
                    onClick={() => setConfirmRide(true)}
                    className="flex w-full border-2 border-transparent hover:border-black rounded-2xl p-3 items-center justify-between cursor-pointer transition-all bg-white shadow-sm hover:shadow-md active:scale-95"
                >
                    <img className="h-14 w-20 object-contain" src="https://i.pinimg.com/474x/8d/21/7b/8d217b1000b642005fea7b6fd6c3d967.jpg" alt="Car" />
                    <div className="flex-1 ml-4">
                        <h4 className="font-bold text-lg flex items-center gap-2">
                            UberGo <span className="text-sm font-medium text-gray-700 flex items-center"><i className="ri-user-fill mr-1 text-xs"></i>4</span>
                        </h4>
                        <h5 className="font-medium text-sm text-gray-800">2 mins away</h5>
                        <p className="font-normal text-xs text-gray-500">Affordable, compact rides</p>
                    </div>
                    <h2 className="font-bold text-xl text-gray-900">₹193.20</h2>
                </div>

                {/* Moto Selection */}
                <div
                    onClick={() => setConfirmRide(true)}
                    className="flex w-full border-2 border-transparent hover:border-black rounded-2xl p-3 items-center justify-between cursor-pointer transition-all bg-white shadow-sm hover:shadow-md active:scale-95"
                >
                    <img className="h-14 w-20 object-contain" src="https://img.autocarpro.in/autocarpro/4d3ef0c9-c75e-46a3-af25-fab216e0bfe8_Untitled.jpg?w=750&h=490&q=75&c=1" alt="Bike" />
                    <div className="flex-1 ml-4">
                        <h4 className="font-bold text-lg flex items-center gap-2">
                            Moto <span className="text-sm font-medium text-gray-700 flex items-center"><i className="ri-user-fill mr-1 text-xs"></i>1</span>
                        </h4>
                        <h5 className="font-medium text-sm text-gray-800">3 mins away</h5>
                        <p className="font-normal text-xs text-gray-500">Affordable motorcycle rides</p>
                    </div>
                    <h2 className="font-bold text-xl text-gray-900">₹63.00</h2>
                </div>

                {/* Auto Selection */}
                <div
                    onClick={() => setConfirmRide(true)}
                    className="flex w-full border-2 border-transparent hover:border-black rounded-2xl p-3 items-center justify-between cursor-pointer transition-all bg-white shadow-sm hover:shadow-md active:scale-95"
                >
                    <img className="h-14 w-20 object-contain" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT53BBuN94t5cnGbeeO_5a7Fv4pCOg5k2lb9ZXqJdlnPQ&s=10" alt="Auto" />
                    <div className="flex-1 ml-4">
                        <h4 className="font-bold text-lg flex items-center gap-2">
                            UberAuto <span className="text-sm font-medium text-gray-700 flex items-center"><i className="ri-user-fill mr-1 text-xs"></i>3</span>
                        </h4>
                        <h5 className="font-medium text-sm text-gray-800">2 mins away</h5>
                        <p className="font-normal text-xs text-gray-500">Affordable auto rides</p>
                    </div>
                    <h2 className="font-bold text-xl text-gray-900">₹118.21</h2>
                </div>
            </div>
        </div>
    )
}

export default VehiclePanel;