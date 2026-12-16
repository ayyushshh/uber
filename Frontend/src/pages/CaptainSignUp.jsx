import { Link, useNavigate } from 'react-router-dom';
import { useState, useContext } from 'react';
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainContext';

function CaptainSignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  const [captainData, setCaptainData] = useContext(CaptainDataContext);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    const captainDataPayload = {
      name: {
        firstName: firstName,
        lastName: lastName
      },
      email: email,
      password: password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: Number(vehicleCapacity),
        vehicleType: vehicleType
      }
    };

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL_CAPTAIN}/signup`, captainDataPayload);

      if (response.status === 201) {
        const data = response.data;
        setCaptainData(data.captain);
        localStorage.setItem("token", data.token);
        navigate("/captain/home");
      }
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }

    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleCapacity("");
    setVehicleType("");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between px-5 py-6 sm:px-12 sm:py-8 select-none">

      {/* 1. Brand Header Area */}
      <div className="w-full max-w-md mx-auto mb-4 sm:mb-8 pt-6">
        <img
          className="h-16 w-16 object-contain"
          src="https://www.svgrepo.com/show/505031/uber-driver.svg"
          alt="Uber Captain logo"
        />
      </div>

      {/* 2. Primary Layout Workspace */}
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center sm:justify-start">

        {/* Welcome Section */}
        <div className="mb-5 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
            Create Captain Account
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Sign up to drive and earn with Uber.
          </p>
        </div>

        {/* Input Form Fields */}
        <form className="space-y-4" onSubmit={handleSignUp}>

          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <input
                required
                type="text"
                placeholder="First name"
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <input
                required
                type="text"
                placeholder="Last name"
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1">
            <input
              required
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <input
              required
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Vehicle Information Section */}
          <div className="pt-2 border-t border-neutral-100">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
              Vehicle Information
            </h2>

            {/* Vehicle Color & Plate Number */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input
                required
                type="text"
                placeholder="Vehicle Color"
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={vehicleColor}
                onChange={(e) => setVehicleColor(e.target.value)}
              />
              <input
                required
                type="text"
                placeholder="Vehicle Plate"
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value)}
              />
            </div>

            {/* Vehicle Capacity & Type */}
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="number"
                min="1"
                max="100"
                placeholder="Capacity"
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={vehicleCapacity}
                onChange={(e) => setVehicleCapacity(e.target.value)}
              />
              <select
                required
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 text-sm focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="" disabled>Vehicle Type</option>
                <option value="car">Car</option>
                <option value="auto">Auto</option>
                <option value="bike">Bike</option>
              </select>
            </div>
          </div>

          {/* Primary Action Call */}
          <button className="w-full bg-black text-white py-3.5 px-4 rounded-lg font-medium text-base hover:bg-neutral-800 transition-colors duration-200 cursor-pointer shadow-sm active:scale-[0.98] mt-2 touch-manipulation">
            Sign up as Captain
          </button>
        </form>

        {/* Link to Captain Sign In */}
        <p className="text-center text-sm text-neutral-600 mt-5 sm:text-left">
          Already registered?{' '}
          <Link to="/captain/signin" className="text-black font-medium underline underline-offset-4 hover:text-neutral-700 transition-colors">
            Sign in
          </Link>
        </p>
      </div>

      {/* 3. Anchored Navigation Action at the Base */}
      <div className="w-full max-w-md mx-auto pt-4 border-t border-neutral-100 mt-6 sm:mt-8">
        <p className='text-center text-xs text-neutral-600 sm:text-left'>
          By proceeding, you consent to get calls or SMS messages from Uber or its affiliates. You can opt-out at any time. <br /> Read <Link to="/privacy" className="text-black font-medium underline underline-offset-4 hover:text-neutral-700 transition-colors">
            Privacy Policy
          </Link>
        </p>
      </div>

    </div>
  );
}

export default CaptainSignUp;