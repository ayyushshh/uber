
function WaitingForCaptain({ setWaitingForDriver }) {
    return (
        <div className="relative">
            {/* Drawer Handle / Close Button */}
            <div className="flex justify-center w-full absolute -top-4">
                <button onClick={() => {
                    setWaitingForDriver(false);
                }}
                    className="text-gray-400 hover:text-gray-600">
                    <i className="text-3xl ri-arrow-down-wide-line cursor-pointer"></i>
                </button>
            </div>

            <div className='flex items-center justify-between'>
                <img className='h-20' src="https://i.pinimg.com/474x/8d/21/7b/8d217b1000b642005fea7b6fd6c3d967.jpg" alt="Selected Car" />
                <div className='text-right'>
                    <h2 className='text-lg font-medium'>Ayush</h2>
                    <h4 className='text-lg font-medium -mt-1 -mb-1'>MP04 AB 123</h4>
                    <p className='text-sm text-gray-600'>Maruti Suzuki alto</p>
                </div>
            </div>

            <div className='flex flex-col gap-4'>

                <div className='w-full space-y-4'>
                    {/* Source details */}
                    <div className='flex items-center gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 rounded-xl transition-colors'>
                        <div className="h-10 w-10 bg-gray-100/80 rounded-full flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                            <i className="text-lg ri-map-pin-fill text-gray-800"></i>
                        </div>
                        <div>
                            <h3 className='text-lg font-bold text-gray-900'>562/11-A</h3>
                            <p className='text-sm text-gray-500'>Kamkariya Talab, Ahmedabad</p>
                        </div>
                    </div>

                    {/* Destination Detail */}
                    <div className='flex items-center gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 rounded-xl transition-colors'>
                        <div className="h-10 w-10 bg-gray-100/80 rounded-full flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                            <i className="text-lg text-gray-800 ri-map-pin-user-fill"></i>
                        </div>
                        <div>
                            <h3 className='text-lg font-bold text-gray-900'>562/11-A</h3>
                            <p className='text-sm text-gray-500'>Kamkariya Talab, Ahmedabad</p>
                        </div>
                    </div>

                    {/* Payment Detail */}
                    <div className='flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors'>
                        <div className="h-10 w-10 bg-gray-100/80 rounded-full flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                            <i className="text-lg ri-bank-card-fill text-gray-800"></i>
                        </div>
                        <div>
                            <h3 className='text-lg font-bold text-gray-900'>₹193.20</h3>
                            <p className='text-sm text-gray-500'>Cash / UPI</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WaitingForCaptain