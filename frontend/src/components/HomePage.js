import React, { useState } from "react";
import DialogBox from "./HomePageDialogBox";
import { useNavigate } from "react-router-dom";
import classes from "../css/HomePageStyles.module.css";

function HomePage() {

    const navigate = useNavigate();
    const [isDialogBoxOpen, setDialogBoxOpen] = useState(false);

    const openDialogBox = () => setDialogBoxOpen(true);
    const closeDialogBox = () => setDialogBoxOpen(false);
    
    return(
        <div className = {classes.wrapper}>
            <div>
                <img 
                    src = "/images/homePage/image1.png" 
                    alt = "TrackFit Logo"
                    className = {classes.image1}/>
            </div>
            <div className = {classes.trackfittitle}>
                <h1> TrackFit </h1>
            </div>
            <div className = {classes.welcome}>
                <h2> Welcome </h2>
            </div>
            <div>
                <img 
                    src = "/images/homePage/image2.png" 
                    alt = "A group of people high-fiving"
                    className = {classes.image2}/>
            </div>
            <div className = {classes.message}>
                <p> "Mindful Moments, Your Pocket<br/>Companion to Wellness" </p>
            </div>
            <div className = {classes.button}>
                <button onClick = {openDialogBox}> Get Started </button>
                <DialogBox 
                    isOpen = {isDialogBoxOpen} 
                    onClose = {closeDialogBox}
                />
            </div>
            <div className = {classes.loginContainer}>
                <div>
                    <p>Already have an account?</p>
                </div>
                <div> 
                    <p
                            className = {classes.loginButton}
                            onClick = { () => 
                                navigate(`/login`)}>
                        Login
                    </p>
                </div>
            </div>
        </div>
    );
}

export default HomePage;