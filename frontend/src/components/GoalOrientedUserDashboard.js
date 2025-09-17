/* ************************************************************************** */

/*
    Application: TrackFit
    File name: GoalOrientedUserDashboard.js
*/

/* ************************************************************************** */

import React, { useEffect, useState } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate } from "react-router-dom";
import GoalOrientedUserService from "../services/goalOrientedUserService";
import classes from "../css/GoalOrientedUserDashboardStyles.module.css";

/* ************************************************************************** */

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'long', 
        day: 'numeric', 
        year: 'numeric'
    });
}

/* ************************************************************************** */


function GoalOrientedUserDashboard() {

    /* ********************************************************************** */

    const { auth, isUserAuthenticated } = useAuth();
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    /* ********************************************************************** */

    useEffect(() => {
        const isAuthenticated = isUserAuthenticated();
        if (!isAuthenticated) {
            console.error("User is not authenticated. Redirecting to login...");
            navigate('/login'); 
            return;
        }

        const fetchUser = async () => {
            try {
                console.log(`Starting to fetch user at frontend/src/
                    components/GoalOrientedUserDashboard.js. 
                    Id: ${auth.userId}`);
                const result = await GoalOrientedUserService(auth)
                    .findOneGoalOrientedUser(auth.userId);
                console.log(`Result received at frontend/src/
                    components/GoalOrientedUserDashboard.js.`, result);
                if (result && result[0]) {
                    setUser(result[0]);
                } else {
                    console.error(`Error at frontend/src/components
                        /GoalOrientedUserDashboard.js: No user found in 
                        the response.`);
                }
            } catch (err) {
                console.error("Error fetching user details:", err);
            }
        };

        fetchUser();
    }, [auth, isUserAuthenticated, navigate]);

    if (!user) {
        return <div>Loading user details...</div>;
    }

    return (
        <div>
            <div className={classes.wrapper}>
                <h1>Welcome,<br/>{user.name}!</h1>
                <div className={classes.info}>
                    <div className={classes.infoRow}>
                        <p className={classes.label}>Gender:</p>
                        <p className={classes.value}>{user.gender}</p>
                    </div>
                    <div className={classes.infoRow}>
                        <p className={classes.label}>DOB:</p>
                        <p className={classes.value}>
                            {formatDate(user.dateOfBirth)}
                        </p>
                    </div>
                    <div className={classes.infoRow}>
                        <p className={classes.label}>Weight in Lbs:</p>
                        <p className={classes.value}>{user.weightInLb}</p>
                    </div>
                    <div className={classes.infoRow}>
                        <p className={classes.label}>Fitness Goal:</p>
                        <p className={classes.value}>{user.fitnessGoal}</p>
                    </div>
                    <div className = {classes.viewWorkoutListButton}>
                        <button onClick = { () =>
                                navigate(`/workoutlistpage/${auth.userId}`)}>
                            View Workout List
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    /* ********************************************************************** */
}

/* ************************************************************************** */

export default GoalOrientedUserDashboard;

/* ************************************************************************** */