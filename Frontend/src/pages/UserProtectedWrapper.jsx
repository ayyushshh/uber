import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserDataContext } from '../context/UserContext';
import axios from "axios";

function UserProtectedWrapper({ children }) {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const [userData, setUserData] = useContext(UserDataContext);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!token) {
            navigate("/user/signin");
            return;
        }

        axios.get(`${import.meta.env.VITE_BASE_URL_USER}/getMe`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                setUserData(response.data);
                setIsLoading(false);
            }
        }).catch((err) => {
            console.log(err);
            localStorage.removeItem("token");
            navigate("/user/signin");
        });
    }, [token, navigate, setUserData]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white text-neutral-600 font-medium">
                Loading...
            </div>
        );
    }

    return (
        <>
            {children}
        </>
    );
}

export default UserProtectedWrapper;