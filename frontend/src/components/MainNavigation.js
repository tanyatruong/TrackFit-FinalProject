import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../services/authorizationService";

import classes from "../css/MainNavigationStyles.module.css";

function MainNavigation() {

    const { auth, isUserAuthenticated } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [loggedIn, setLoggedIn] = useState(false);
    const { logout } = useAuth();

    useEffect(() => {
        const isAuthenticated = isUserAuthenticated();

        if(isAuthenticated) {
            setLoggedIn(true);
        }
    }, [auth, isUserAuthenticated, loggedIn, logout]);

    const handleLogout = async() => {

        try {
            const result = await logout(() => {
                console.log("User has been logged out succesfully!")
            });
    
            if (result) {
                console.log(result);
                navigate(`/`)
            }
        } catch(err) {
            console.error(`Error at /frontend/src/components` +
                `/MainNavigation.js: ${err}`);
        }
    }

    return(
        <header className = {location.pathname === '/supportroleuserregister' ||
                location.pathname === '/goalorienteduserregister' ? 
                classes.grayHeader : classes.whiteHeader} >
            <div className = {classes.logoImage}>
                <img 
                    src = "/images/mainNavigation/image1.png"
                    alt = "TrackFit Logo" 
                    onClick = { () => 
                        navigate(`/`)}/>
            </div>
            <nav>
                <ul className = {classes.list}>
                    <li>
                        <NavLink
                            to = "/"
                            className={({ isActive }) =>
                                isActive ? classes.active : undefined
                            }
                            end
                        >
                            Home
                        </NavLink>
                    </li>
                    {!loggedIn && (<li>
                        <NavLink
                            to = "/login"
                            className={({ isActive }) =>
                                isActive ? classes.active : undefined
                            }
                            end
                        >
                            Login
                        </NavLink>
                    </li>)}
                    {loggedIn && (auth.userType === "supportRoleUser") && (
                        <>
                            <li>
                                <NavLink
                                    to = "supportroleuserdashboard/:userId"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                    end
                                >
                                    My Dashboard
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to = "clientlistpage/:userId"
                                    className={({ isActive }) =>
                                        isActive ? classes.active : undefined
                                    }
                                    end
                                >
                                    My Clients
                                </NavLink>
                            </li>
                        </>
                    )}
                    {loggedIn && (auth.userType === "goalOrientedUser") && (
                            <>
                                <li>
                                    <NavLink
                                        to = "goalorienteduserdashboard/:userId"
                                        className={({ isActive }) =>
                                            isActive ? classes.active : undefined
                                        }
                                        end
                                    >
                                        My Dashboard
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to = "/workoutlistpage/:userId"
                                        className={({ isActive }) =>
                                            isActive ? classes.active : undefined
                                        }
                                        end
                                    >
                                        My Workouts
                                    </NavLink>
                                </li>
                            </>
                    )}
                    {loggedIn && (
                        <li>
                            <NavLink
                                to = "/"
                                className={({ isActive }) =>
                                    isActive ? classes.active : undefined
                                }
                                onClick = { handleLogout }
                                end
                            >
                                Logout
                            </NavLink>
                        </li>
                    )}
                </ul>
            </nav>
        </header>
    );
}

export default MainNavigation;