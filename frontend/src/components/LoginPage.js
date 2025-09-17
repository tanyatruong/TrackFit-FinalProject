/* ************************************************************************** */

/*
    Application: TrackFit
    File name: LoginPage.js
*/

/* ************************************************************************** */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../services/authorizationService";
import DialogBox from "./HomePageDialogBox";

import classes from "../css/LoginPage.module.css";

/* ************************************************************************** */

function LoginPage() {

    /* ********************************************************************** */

    const { login } = useAuth();

    const [data, setData] = useState({
        email: "",
        password: ""
    });

    const [dataError, setDataError] = useState(null);

    const navigate = useNavigate();

    const [isDialogBoxOpen, setDialogBoxOpen] = useState(false);

    const openDialogBox = () => setDialogBoxOpen(true);
    const closeDialogBox = () => setDialogBoxOpen(false);

    /* ********************************************************************** */

    const handleDataUpdate = (event) => {
        const { name, value } = event.target;
        setData((prevData) => ({...prevData, [name]: value }));
    }

    const handleSubmit = async(event) => {
        
        event.preventDefault();

        if(!data.email) {
            setDataError("Please enter your email to continue");
            return;
        }
        if(!data.password) {
            setDataError("Please enter your password to continue");
            return;
        }

        setDataError(null);

        console.log(`Data at frontend/src/components/LoginPage.js:`, data);

        try {
            const result = await login(data);
            if (result.error) {
                setDataError("Invalid email or password. Please try again.")
            } else {
                console.log("Success logging in");
                const { userType, _id } = result.user;
                if (userType === "supportRoleUser") {
                    navigate(`/supportroleuserdashboard/${_id}`);
                } else if (userType === "goalOrientedUser") {
                    navigate(`/goalorienteduserdashboard/${_id}`);
                } else {
                    setDataError("Unknown user type");
                }
            }
        } catch (err) {
            setDataError("An error occurred. Please try again.");
        }
    }
    
    /* ********************************************************************** */

    return (
        <div className = { classes.wrapper }>
            <div className = { classes.error }> 
                {dataError && <p> { dataError } </p>} 
            </div>
            <div>
                <img 
                    src = "/images/homePage/image1.png" 
                    alt = "TrackFit Logo"
                    className = {classes.image1}
                    onClick = { () => 
                        navigate(`/`)}/>
            </div>
            <div className = { classes.title }>
                <h1
                    onClick = { () => 
                        navigate(`/`)}>TrackFit</h1>
            </div>
            <div className = { classes.message }>
                <p>Sign In</p>
            </div>
            <div>
                <form className = { classes.form }> 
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
                        placeholder = "Your Password"
                        required
                        type = "password"
                        value = { data.password }/>
                    <div className = { classes.buttons }>
                        <button 
                            className = { classes.signInButton }
                            onClick = { handleSubmit }>SIGN IN</button>
                    </div>
                    <div>
                        <img 
                            src = "/images/loginPage/image1.png" 
                            alt = "Two persons lifting weights."
                            className = {classes.image2}/>
                    </div>
                    <div className = {classes.link}> 
                        <p className = {classes.link1}>Don't have an account? </p>
                        <p  
                            className = {classes.link2}
                            onClick = { openDialogBox }>Create Account</p>
                        <DialogBox 
                            isOpen = {isDialogBoxOpen} 
                            onClose = {closeDialogBox}
                        />
                    </div>
                    <div className = {classes.homePageButtonContainer}>
                        <div>
                            <p>Back to</p>
                        </div>
                        <div
                                className = {classes.homePageButton}
                                onClick = { () => 
                                    navigate(`/`)}>
                            <p>Home Page</p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );

    /* ********************************************************************** */
}

/* ************************************************************************** */

export default LoginPage;

/* ************************************************************************** */