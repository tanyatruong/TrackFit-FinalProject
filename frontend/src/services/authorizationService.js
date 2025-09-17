/* ************************************************************************** */

/*
    Application: TrackFit
    File name: authorizationService.js
*/

/* ************************************************************************** */

import React, { createContext, useContext, useState } from 'react';

export const AuthorizationContext = createContext(null);

/* ************************************************************************** */

export const AuthorizationService = ({ children }) => {

    const [auth, setAuth] = useState({ token: null, userId: null, userType: null });

    const login = async (user) => {
        console.log(`User at frontend/src/services/authorizationService.js:`, 
            user)
        try {
            let response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(user)
            })

            let data = await response.json();

            if (data.token) {
                
                sessionStorage.setItem('jwt', JSON.stringify(data.token))
                
                setAuth({ 
                    token: data.token, 
                    userId: data.user._id,
                    userType: data.user.userType });
                
                return data;
            }

            return data;
        } catch (err) {
            console.error(`Error caught at frontend/src/services
                /authorizationService.js`, err);
        }
    }

    const logout = async (callbackFunction) => {
        try {
            let responseFromServer = await fetch('/api/auth/logout', { 
                method: 'GET',
                credentials: 'include'
            });
            if (!responseFromServer.ok) {
                throw new Error("Failed to log out from the server");
            }
            clearToken();
            setAuth({ token: null, userId: null, userType: null });
            if (callbackFunction && typeof callbackFunction === 'function') {
                callbackFunction();
            }
            return await responseFromServer.json()
        } catch(error) { 
            console.log(error);
            return null;
        } 
    } 

    function clearToken() {
        if (typeof window !== "undefined") {
            sessionStorage.removeItem('jwt');
        }
        document.cookie = "tokenCookie=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    }

    const isUserAuthenticated = () => {
        console.log("Checking if user is authenticated...");
        if (typeof window == "undefined") {
            console.log("Not running in a browser environment.");
            return false
        }
        const jwt = sessionStorage.getItem('jwt');
        if (jwt) {
            console.log("JWT found, user is authenticated.");
            return JSON.parse(jwt);
        } else {
            console.log("No JWT found, user is not authenticated.");
            return false;
        }
    }

    return (
        <AuthorizationContext.Provider value={{ auth, login, logout, 
                isUserAuthenticated }}>
            {children}
        </AuthorizationContext.Provider>
    );
};

/* ************************************************************************** */

export const useAuth = () => useContext(AuthorizationContext);

/* ************************************************************************** */