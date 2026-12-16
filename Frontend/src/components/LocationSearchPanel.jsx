import React from "react";

function LocationSearchPanel({ setClick, setVehiclePanel }) {
    // Sample location suggestions array
    const locations = [
        "24B, Near Kapoor's Cafe, Sheriyans Coding School, Bhopal",
        "22A, Near Sharma Chai, MP Nagar Zone 2, Bhopal",
        "10B, Opposite DB City Mall, Maharana Pratap Nagar, Bhopal",
        "56, Near Gulmohar Complex, New Market, Bhopal",
    ];

    // const handleSelectLocation = (location) => {
    //     if (activeField === "pickup" && setPickup) {
    //         setPickup(location);
    //     } else if (activeField === "destination" && setDestination) {
    //         setDestination(location);
    //     }
    //     // Optionally close or shrink panel on selection
    //     if (setClick) setClick(false);
    // };

    return (
        <div className="space-y-3 py-2">
            {locations.map((elem, idx) => (
                <div
                    key={idx}
                    // onClick={() => handleSelectLocation(elem)}
                    onClick={() => {
                        setClick(false)
                        setVehiclePanel(true)
                    }}
                    className="flex items-center gap-4 p-3 border-2 border-gray-100 hover:border-gray-300 active:border-black rounded-xl cursor-pointer transition-all duration-200 bg-white"
                >
                    {/* Icon Badge */}
                    <div className="bg-gray-100 h-10 w-10 min-w-10 rounded-full flex items-center justify-center flex-shrink-0 text-gray-700">
                        <i className="ri-map-pin-fill text-lg"></i>
                    </div>

                    {/* Location Text */}
                    <h4 className="font-medium text-gray-800 text-sm leading-tight line-clamp-2">
                        {elem}
                    </h4>
                </div>
            ))}
        </div>
    );
}

export default LocationSearchPanel;