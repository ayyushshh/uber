import { createContext, useState } from "react"

// eslint-disable-next-line react-refresh/only-export-components
export const UserDataContext = createContext();

function UserContext({ children }) {
    const [userData, setUserData] = useState({
        name: {
            firstName: "",
            lastName: ""
        },
        email: ""
    });

    return (
        <UserDataContext.Provider value={[userData, setUserData]}>
            {children}
        </UserDataContext.Provider>
    )
}

export default UserContext