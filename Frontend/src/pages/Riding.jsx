import { Link } from 'react-router-dom'

function Riding() {
    return (
        <div className="h-screen flex flex-col">
            {/* Home Button */}
            <Link
                to="/"
                className="fixed right-4 top-4 h-10 w-10 bg-white flex items-center justify-center rounded-full shadow-md hover:bg-gray-100 transition"
            >
                <i className="text-lg font-medium ri-home-5-line"></i>
            </Link>

            {/* Map Section */}
            <div className="h-1/2">
                <img
                    className="h-full w-full object-cover"
                    src="https://external-preview.redd.it/google-map-so-you-can-easily-find-the-nearest-privately-v0-hPwWHhD-1XKEUk6cNbOUctdKOsy9FJpR8mGQ4boxBFc.jpeg?auto=webp&s=ad6263aa83f12715b807cf753209236d19a251b9"
                    alt="Map View"
                />
            </div>

            {/* Ride Details Section */}
            <div className="h-1/2 p-4 flex flex-col justify-between">
                {/* Driver Info */}
                <div className="flex items-center justify-between mb-4">
                    <img
                        className="h-20 w-20 rounded-lg object-cover"
                        src="https://i.pinimg.com/474x/8d/21/7b/8d217b1000b642005fea7b6fd6c3d967.jpg"
                        alt="Car"
                    />
                    <div className="text-right">
                        <h2 className="text-lg font-semibold">Ayush</h2>
                        <h4 className="text-md font-medium text-gray-700">MP04 AB 123</h4>
                        <p className="text-sm text-gray-500">Maruti Suzuki Alto</p>
                    </div>
                </div>

                {/* Ride Info Cards */}
                <div className="space-y-4">
                    {/* Destination */}
                    <div className="flex items-center gap-4 p-4 rounded-xl shadow-sm hover:bg-gray-50 transition">
                        <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <i className="text-lg text-gray-800 ri-map-pin-user-fill"></i>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">562/11-A</h3>
                            <p className="text-sm text-gray-500">Kamkariya Talab, Ahmedabad</p>
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="flex items-center gap-4 p-4 rounded-xl shadow-sm hover:bg-gray-50 transition">
                        <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <i className="text-lg ri-bank-card-fill text-gray-800"></i>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">₹193.20</h3>
                            <p className="text-sm text-gray-500">Cash / UPI</p>
                        </div>
                    </div>
                </div>

                {/* Payment Button */}
                <button className="w-full bg-black text-white font-bold py-3 mt-6 rounded-xl text-lg hover:bg-neutral-800 active:scale-95 transition-all shadow-md">
                    Make a Payment
                </button>
            </div>
        </div>
    )
}

export default Riding
