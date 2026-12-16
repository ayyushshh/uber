import { useContext, useState } from "react";
import { UserDataContext } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function UserSignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userData, setUserData] = useContext(UserDataContext);

  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    const data = {
      name: {
        firstName: firstName,
        lastName: lastName
      },
      email: email,
      password: password
    }
    
    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL_USER}/signup`, data);
      if (response.status === 201) {
        const newData = response.data;
        const userPayload = {
          name: {
            firstName: newData.user.name.firstName,
            lastName: newData.user.name.lastName
          },
          email: newData.user.email,
        };

        setUserData(userPayload);
        localStorage.setItem("token", newData.token);
        navigate("/dashboard");

        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      const rawMsg = err.response?.data?.message;
      let displayMsg = "Sign up failed. Please check your details.";
      if (typeof rawMsg === 'string') {
        try {
          const parsed = JSON.parse(rawMsg);
          if (Array.isArray(parsed) && parsed[0]?.message) {
            displayMsg = parsed[0].message;
          } else {
            displayMsg = rawMsg;
          }
        } catch {
          displayMsg = rawMsg;
        }
      } else if (Array.isArray(rawMsg) && rawMsg[0]?.message) {
        displayMsg = rawMsg[0].message;
      }
      setErrorMessage(displayMsg);
      console.log("Signup error:", displayMsg);
    }
  };

  return (
    // Full screen layout wrapper matching the high-end Sign-in branding
    <div className="min-h-screen bg-white flex flex-col justify-between px-5 py-6 sm:px-12 sm:py-8 select-none">

      {/* 1. Brand Header Area (Locked strictly to the top boundary) */}
      <div className="w-full max-w-md mx-auto mb-4 sm:mb-8 pt-10">
        <img
          className="h-6 w-auto object-contain"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" // Using the official crisp Uber script logo for consistent look
          alt="Uber logo"
        />
      </div>

      {/* 2. Primary Layout Workspace */}
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center sm:justify-start">

        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
            Create your account.
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Sign up to start riding with Uber.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
            {errorMessage}
          </div>
        )}

        {/* Input Form Fields */}
        <form className="space-y-4" onSubmit={handleSignUp}>

          {/* Side-by-Side row structure for Name Fields (Saves vital vertical space on mobile) */}
          <div className="grid grid-cols-2 gap-3">
            {/* here we add flex and after giving flex we can do w-1/2 so it comes on smae line and we can gap them and here 1/2 just give them half size to each element */}
            <div className="space-y-1">
              <input
                required
                type="text"
                placeholder="First name"
                className="w-full px-4 py-3.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-base focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
              />
            </div>
            <div className="space-y-1">
              <input
                required
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
                placeholder="Last name"
                className="w-full px-4 py-3.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-base focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
              />
            </div>
          </div>

          {/* Email Input Field (Correctly separated from Last Name container) */}
          <div className="space-y-1">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder="Enter your email"
              className="w-full px-4 py-3.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-base focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Password Input Field */}
          <div className="space-y-1">
            <input
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 placeholder-neutral-400 text-base focus:outline-none focus:border-black focus:bg-white transition-all duration-200"
            />
          </div>

          {/* Primary Action Call */}
          <button className="w-full bg-black text-white py-3.5 px-4 rounded-lg font-medium text-base hover:bg-neutral-800 transition-colors duration-200 cursor-pointer shadow-sm active:scale-[0.98] mt-2 touch-manipulation">
            Sign up
          </button>
        </form>

        {/* Footnote Link to Registration Switch */}
        <p className="text-center text-sm text-neutral-600 mt-6 sm:text-left">
          Already have an account?{' '}
          <Link to="/user/signin" className="text-black font-medium underline underline-offset-4 hover:text-neutral-700 transition-colors">
            Sign in
          </Link>
        </p>
      </div>

      {/* 3. Anchored Navigation Action at the Base */}
      <div className="w-full max-w-md mx-auto pt-4 border-t border-neutral-100 mt-8 sm:mt-12">
        <p className='text-center text-xs text-neutral-600 sm:text-left'>
          By proceeding, you consent to get calls or SMS messages from Uber or its affiliates. You can opt-out at any time. <br /> Read <Link to="/privacy" className="text-black font-medium underline underline-offset-4 hover:text-neutral-700 transition-colors">
            Privacy Policy
          </Link>
        </p>
      </div>

    </div>
  )
}

export default UserSignUp