import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserLogout() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate("/user/signin");
            return;
        }

        axios.post(`${import.meta.env.VITE_BASE_URL_USER}/logout`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                localStorage.removeItem("token");
                navigate("/user/signin");
            }
        }).catch(() => {
            localStorage.removeItem("token");
            navigate("/user/signin");
        });
    }, [token, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-white text-neutral-600 font-medium">
            Logging out...
        </div>
    );
}

export default UserLogout;