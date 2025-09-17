/* ************************************************************************** */

/*
    Application: TrackFit
    File name: GoalOrientedUserRegisterPage.js
*/

/* ************************************************************************** */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import goalOrientedUserService from "../services/goalOrientedUserService";

import classes from "../css/GoalOrientedUserRegisterPageStyles.module.css";

/* ************************************************************************** */

function GoalOrientedUserRegisterPage() {

    /* ********************************************************************** */

    const GoalOrientedUserService = goalOrientedUserService();

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        reTypedPassword: "",
        gender: "",
        dateOfBirth: "",
        weightInLb: "",
        fitnessGoal: "",
        userType: "goalOrientedUser",
        assignedFitnessProfessional: ""
    });

    const [dataError, setDataError] = useState(null);

    const navigate = useNavigate();

    /* ********************************************************************** */

    const isValidDate = (date) => {
        const parsedDate = new Date(date);
        return parsedDate instanceof Date && !isNaN(parsedDate);
    }

    const handleDataUpdate = (event) => {
        const { name, value } = event.target;
        setData((prevData) => ({...prevData, [name]: value }));
    }

    const handleDateFocus = (event) => {
        event.target.type = "date";
    }

    const handleWeightFocus = (event) => {
        event.target.type = "number";
    }

    const handleDateBlur = (event) => {
        if (!event.target.value) {
            event.target.type = "text";
            event.target.placeholder = "DOB";
        }
    }

    const handleWeightBlur = (event) => {
        if (!event.target.value) {
            event.target.type = "text";
            event.target.placeholder = "Weight lb";
        }
    };

    const handleSubmit = async(event) => {
        event.preventDefault();
        if (!data.name || /\d/.test(data.name)) {
            setDataError("Please enter a valid name.");
            return;
        }
        if (!data.email || 
                !/^[\w\-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email)) {
            setDataError("Please enter a valid email.");
            return;
        }
        if (!data.password || data.password.length < 8) {
            setDataError(`Please enter a valid password. Passwords must be 8 
                characters or longer.`);
            return;
        }
        if (!data.reTypedPassword || data.reTypedPassword !== data.password) {
            setDataError("Passwords don't match.");
            return;
        }
        if (!data.gender) {
            setDataError("Please enter your gender to proceed.");
            return
        }
        if (!data.dateOfBirth || !isValidDate(data.dateOfBirth)) {
            setDataError("Please enter a valid date of birth.");
            return;
        }
        if(!data.weightInLb) {
            setDataError("Please enter a valid weight in lbs.");
            return;
        }
        if(!data.fitnessGoal) {
            setDataError("Please enter a fitness goal to proceed");
            return;
        }

        setDataError(null);

        try {
            console.log(`Starting to assign a fitness pofessional at /frontend/
                src/components/GoalOrientedUserRegisterPage.js.`);
            const result = await GoalOrientedUserService
                .assignFitnessProfessional();
            console.log(`At /frontend/src/components
                /GoalOrientedUserRegisterPage.js. Logging in fetched support 
                role user id: `, result);
            if (result && result.supportRoleUserId) {
                setData((prevData) => ({
                    ...prevData,
                    assignedFitnessProfessional: result.supportRoleUserId
                }));
            } else {
                console.log(`At /frontend/src/components
                    /GoalOrientedUserRegisterPage.js. No fitness professional available, continuing without assignment.`);
                // Continue without fitness professional assignment
            }
        } catch (err) {
            console.error(`Error at /frontend/src/components
                    /GoalOrientedUserRegisterPage.js`, err);
            setDataError("An error occurred. Please try again.");
        }
    }

    useEffect(() => {
        const createUser = async() => {
            if (data.assignedFitnessProfessional) {
                console.log(`assignedFitnessProfessional updated:`, 
                    data.assignedFitnessProfessional);
                try {
                    console.log(`Starting to create user at /frontend/src/components
                        /GoalOrientedUserRegisterPage.js with data:`, data);
                    const result = await 
                        GoalOrientedUserService.createGoalOrientedUser(data);
                    if (result && 
                            result === "Goal Oriented User created successfully!") {
                        navigate("/login"); 
                    }
                } catch (err) {
                    setDataError("An error occurred. Please try again.");
                }
            }
        }
        createUser();
    }, [data.assignedFitnessProfessional, data, GoalOrientedUserService, 
        navigate])

    const handleCancel = (event) => {
        event.preventDefault();
        navigate("/");
    }

    /* ********************************************************************** */

    return (
        <div className = { classes.wrapper }>
            <div className = { classes.error }> 
                {dataError && <p> { dataError } </p>} 
            </div>
            <div>
                <h1>Sign Up</h1>
            </div>
            <div className = { classes.message }>
                <p>Please complete your<br/>biodata correctly</p>
            </div>
            <div>
                <form className = { classes.form }> 
                    <input 
                        id = "name"
                        name = "name" 
                        onChange = { handleDataUpdate }
                        placeholder = "Your Name"
                        required
                        type = "text" 
                        value = { data.name }/>
                    <input 
                        id = "email"
                        name = "email" 
                        onChange = { handleDataUpdate }
                        placeholder = "Your Email"
                        required
                        type = "text" 
                        value = { data.email }/>
                    <input 
                        id = "password"
                        name = "password"
                        onChange = { handleDataUpdate }
                        placeholder = "Create Your Password"
                        required
                        type = "password"
                        value = { data.password }/>
                    <input
                        id = "reTypedPassword"
                        name = "reTypedPassword"
                        onChange = { handleDataUpdate }
                        placeholder = "Re-Type Your Password"
                        required
                        type = "password"
                        value = { data.reTypedPassword }/>
                    <input 
                        id = "gender"
                        name = "gender"
                        onChange = { handleDataUpdate }
                        placeholder = "Gender"
                        required
                        type = "text"
                        value = { data.gender }/>
                    <input 
                        id = "dateOfBirth"
                        name = "dateOfBirth"
                        onFocus = { handleDateFocus }
                        onBlur = { handleDateBlur }
                        onChange = { handleDataUpdate }
                        placeholder = "DOB"
                        required
                        type = "text"
                        value = { data.dateOfBirth }/>
                    <input 
                        id = "weightInLb"
                        name = "weightInLb"
                        min = "0.00"
                        onFocus = { handleWeightFocus }
                        onBlur = { handleWeightBlur }
                        onChange = { handleDataUpdate }
                        placeholder = "Weight lb"
                        required
                        step = "0.01"
                        type = "number"
                        value = { data.weightInLb }/>
                    <input 
                        id = "fitnessGoal"
                        name = "fitnessGoal"
                        onChange = { handleDataUpdate }
                        placeholder = "Fitness Goal"
                        required
                        type = "text"
                        value = { data.fitnessGoal }/>
                    <div className = { classes.buttons }>
                        <button 
                                className = { classes.createAccountButton }
                                onClick = { handleSubmit }>
                            Create<br/>Account
                        </button>
                        <button 
                            className = { classes.cancelButton }
                            onClick = { handleCancel }>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );

    /* ********************************************************************** */
}

/* ************************************************************************** */

export default GoalOrientedUserRegisterPage;

/* ************************************************************************** */