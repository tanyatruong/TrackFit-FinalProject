/* ************************************************************************** */

/*
    Application: TrackFit
    File name: SupportRoleUserRegisterPage.js
*/

/* ************************************************************************** */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import supportRoleUserService from "../services/supportRoleUserService";

import classes from "../css/SupportRoleUserRegisterPageStyles.module.css";

/* ************************************************************************** */

function SupportRoleUserRegisterPage() {

    /* ********************************************************************** */

    const SupportRoleUserService = supportRoleUserService();

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        reTypedPassword: "",
        gender: "",
        dateOfBirth: "",
        areaOfExpertise: "",
        userType: "supportRoleUser"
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

    const handleDateBlur = (event) => {
        if (!event.target.value) {
            event.target.type = "text";
            event.target.placeholder = "DOB";
        }
    }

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
        if(!data.areaOfExpertise) {
            setDataError("Please enter a valid area of expertise");
            return;
        }

        setDataError(null);

        try {
            const result = await 
                SupportRoleUserService.createSupportRoleUser(data);
            if (result && 
                    result === "Support Role User created successfully!") {
                navigate("/login");
            }
        } catch (err) {
            setDataError("An error occurred. Please try again.");
        }
    }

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
                        id = "areaOfExpertise"
                        name = "areaOfExpertise"
                        onChange = { handleDataUpdate }
                        placeholder = "Area of Expertise"
                        required
                        type = "text"
                        value = { data.areaOfExpertise }/>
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

export default SupportRoleUserRegisterPage;

/* ************************************************************************** */