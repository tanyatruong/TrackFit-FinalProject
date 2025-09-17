import React from "react";
import { Outlet, useLocation } from "react-router-dom";

import MainNavigation from "./MainNavigation";

function RootLayout() {
    const location = useLocation();
    return (
        <>
            {location.pathname !== '/' && 
                location.pathname !== '/login' && ( 
            <MainNavigation /> 
            )}
            <main>
                <Outlet/>
            </main>
        </>
    );
}

export default RootLayout;