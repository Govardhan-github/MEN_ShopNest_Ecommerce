import React, { createContext, useState } from 'react';

export const AuthenticationContext = createContext();

function AuthContext({ children }) {

    const [user, setUser] = useState(null);

    const login = (userData) => {
        setUser(userData)
        localStorage.setItem("userInfo", JSON.stringify(userData));
    }
    const logout = () => {
        setUser(null)
        localStorage.removeItem("userInfo");
    }

    return (
        <AuthenticationContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthenticationContext.Provider>
    )
}

export default AuthContext