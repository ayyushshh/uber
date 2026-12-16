import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CaptainDataContext } from '../context/CaptainContext';
import axios from "axios";

function CaptainProtectedWrapper({ children }) {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const [captainData, setCaptainData] = useContext(CaptainDataContext);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!token) {
            navigate("/captain/signin");
            return;
        }

        axios.get(`${import.meta.env.VITE_BASE_URL_CAPTAIN}/getMe`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                setCaptainData(response.data);
                setIsLoading(false);
            }
        }).catch((err) => {
            console.log(err);
            localStorage.removeItem("token");
            navigate("/captain/signin");
        });
    }, [token, navigate, setCaptainData]);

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

export default CaptainProtectedWrapper;