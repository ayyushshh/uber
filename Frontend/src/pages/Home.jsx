import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="h-screen w-full overflow-hidden select-none bg-neutral-900">
      {/* Main Container with Background Image */}
      <div 
        className="relative h-full w-full bg-cover bg-center flex flex-col justify-between p-6 sm:p-12"
        style={{ 
        // Using a beautiful, high-res premium cityscape photography asset optimized for wide viewports
        backgroundImage: `url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop')` 
      }}>
        {/* Subtle top dark overlay gradient to make the white logo pop regardless of brightness */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 pointer-events-none" />

        {/* 1. Logo Section (Layered safely above gradient) */}
        <div className="relative z-10">
          <img 
            className="h-6 w-auto object-contain brightness-0 invert" 
            src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" 
            alt="Uber logo" 
          />
        </div>

        {/* 2. Interactive Bottom Sheet Area */}
        <div className="relative z-10 w-full max-w-md mx-auto bg-white rounded-2xl p-6 shadow-xl sm:p-8 transform transition-transform duration-300">
          
          {/* Header Typography */}
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              Move the way you want
            </h2>
            <p className="text-sm text-neutral-500">
              Discover rides, deliveries, and more near you.
            </p>
          </div>

          {/* Premium High-Radius Action Button */}
          <div className="mt-6">
            <Link 
              to="/user/signin" 
              className="w-full bg-black text-white py-4 px-4 text-center font-medium text-base rounded-xl hover:bg-neutral-800 active:scale-[0.98] transition-all duration-200 block touch-manipulation shadow-md tracking-wide"
            >
              Get Started
            </Link>
          </div>
          
        </div>
        
      </div>
    </div>
  )
}

export default Home