import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CaptainLogout() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate("/captain/signin");
            return;
        }

        axios.post(`${import.meta.env.VITE_BASE_URL_CAPTAIN}/logout`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                localStorage.removeItem("token");
                navigate("/captain/signin");
            }
        }).catch(() => {
            localStorage.removeItem("token");
            navigate("/captain/signin");
        });
    }, [token, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-white text-neutral-600 font-medium">
            Logging out...
        </div>
    );
}

export default CaptainLogout;