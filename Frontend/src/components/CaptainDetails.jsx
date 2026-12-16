function CaptainDetails() {
    return (
        <div>
            <div className='flex items-center justify-between'>
                <div className='flex items-center justify-start gap-3'>
                    <img className='h-12 w-12 rounded-full object-cover' src="https://i.pinimg.com/474x/8d/21/7b/8d217b1000b642005fea7b6fd6c3d967.jpg" alt="Captain Avatar" />
                    <h4 className='text-lg font-semibold capitalize text-gray-800'>Alex Rodrigues</h4>
                </div>
                <div className='text-right'>
                    <h4 className='text-xl font-bold text-gray-900'>₹456.60</h4>
                    <p className='text-sm text-gray-500 font-medium'>Earned</p>
                </div>
            </div>

            <div className='grid grid-cols-3 p-4 mt-6 bg-gray-100 rounded-2xl gap-2 text-center'>
                <div className='flex flex-col items-center justify-center'>
                    <i className="text-2xl mb-1 text-gray-700 ri-time-line"></i>
                    <h5 className='text-lg font-bold text-gray-900'>10.2</h5>
                    <p className='text-xs text-gray-500 font-medium'>Hours Online</p>
                </div>
                <div className='flex flex-col items-center justify-center'>
                    <i className="text-2xl mb-1 text-gray-700 ri-dashboard-2-line"></i>
                    <h5 className='text-lg font-bold text-gray-900'>22</h5>
                    <p className='text-xs text-gray-500 font-medium'>Total Trips</p>
                </div>
                <div className='flex flex-col items-center justify-center'>
                    <i className="text-2xl mb-1 text-gray-700 ri-booklet-fill"></i>
                    <h5 className='text-lg font-bold text-gray-900'>54.3</h5>
                    <p className='text-xs text-gray-500 font-medium'>Trips Month</p>
                </div>
            </div>
        </div>
    )
}

export default CaptainDetails