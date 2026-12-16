import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx"
import CaptainSignUp from "./pages/CaptainSignUp.jsx";
import CaptainSignin from "./pages/CaptainSignIn.jsx";
import UserSignUp from "./pages/UserSignUp.jsx";
import UserSignin from "./pages/UserSignIn.jsx";
import UserLogout from "./pages/UserLogout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CaptainDashboard from "./pages/CaptainDashboard.jsx";
import UserProtectedWrapper from "./pages/UserProtectedWrapper.jsx";
import CaptainProtectedWrapper from "./pages/CaptainProtectedWrapper.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import Riding from "./pages/Riding.jsx";
import CaptainRiding from "./pages/CaptainRiding.jsx";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/dashboard" element={
          <UserProtectedWrapper>
            <Dashboard />
          </UserProtectedWrapper>
        } />
        <Route path="/user/signin" element={<UserSignin />} />
        <Route path="/user/logout" element={
          <UserProtectedWrapper>
            <UserLogout />
          </UserProtectedWrapper>
        } />
        <Route path="/riding" element={
          <UserProtectedWrapper>
            <Riding />
          </UserProtectedWrapper>
        } />
        <Route path="/user/signup" element={<UserSignUp />} />
        <Route path="/captain/signin" element={<CaptainSignin />} />
        <Route path="/captain/signup" element={<CaptainSignUp />} />
        <Route path="/captain/home" element={
          <CaptainProtectedWrapper>
            <CaptainDashboard />
          </CaptainProtectedWrapper>
        } />
        <Route path="/captain/logout" element={
          <CaptainProtectedWrapper>
            <UserLogout />
          </CaptainProtectedWrapper>
        } />
        <Route path="/captain/riding" element={<CaptainProtectedWrapper>
          <CaptainRiding />
        </CaptainProtectedWrapper>} />
      </Routes>
    </div>
  )
}

export default App