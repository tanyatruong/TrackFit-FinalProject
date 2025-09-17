/* ************************************************************************** */

/*
    Application: TrackFit
    File name: ClientPage.js
*/

/* ************************************************************************** */

import React, { useEffect } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate, useLocation } from "react-router-dom";

import classes from "../css/ClientPageStyles.module.css"

/* ************************************************************************** */

function ClientPage() {

    const { auth, isUserAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { client } = location.state || {};

    if (!client) {
        console.error(`Error ar /frontend/src/components/ClientPage.js: ` +
            `Client not found.`); 
    }

    useEffect(() => {
        
        const isAuthenticated = isUserAuthenticated();

        if (!isAuthenticated) {
            console.error("User is not authenticated. Redirecting to login...");
            navigate('/login'); 
            return;
        }
    }, [auth, isUserAuthenticated, navigate]);


    const calculateAge = (dob) => {

        const birthDate = new Date(dob);
        const currentDate = new Date();

        let age = currentDate.getFullYear() - birthDate.getFullYear();
        
        const hasHadBirthdayThisYear = 
            currentDate.getMonth() > birthDate.getMonth() ||
            (currentDate.getMonth() === birthDate.getMonth() &&
            currentDate.getDate() >= birthDate.getDate());

        if (!hasHadBirthdayThisYear) {
            age--;
        }

        return age;
    };

    return (
        <div className = { classes.wrapper }>
            <div>
                <h1>{ client.name }'s Profile</h1>
            </div>
            <div className = { classes.bigGroup }>
                <div className = { classes.group }>
                    <p className={ classes.label }>Age:</p>
                    <p className={ classes.value }>{ calculateAge(client.dateOfBirth) }</p>
                </div>
                <div className = { classes.group }>
                    <p className={ classes.label }>Weight in lb:</p>
                    <p className={ classes.value }>{ client.weightInLb }</p>
                </div>
                <div className = { classes.goal }>
                    <p className={ classes.goalLabel }>Client's Goal Summary</p>
                    <p className={ classes.goalValue }>{ client.fitnessGoal }</p>
                </div>
            </div>
            <div className = { classes.recommendWorkoutButton }>
                <button onClick = { () => 
                        navigate(`/recommendworkoutpage/${auth.userId}/${client._id}`,
                            { state: { client } })}>
                    Recommend a Workout
                </button>
            </div>
        </div>
    )
}

/* ************************************************************************** */

export default ClientPage;

/* ************************************************************************** */