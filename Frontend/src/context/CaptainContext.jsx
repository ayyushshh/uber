import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CaptainDataContext = createContext();

function CaptainContext({ children }) {
    const [captainData, setCaptainData] = useState({
        name: {
            firstName: "",
            lastName: ""
        },
        email: "",
        vehicle: {
            color: "",
            plate: "",
            capacity: "",
            vehicleType: ""
        }
    });

    return (
        <CaptainDataContext.Provider value={[captainData, setCaptainData]}>
            {children}
        </CaptainDataContext.Provider>
    )
}

export default CaptainContext