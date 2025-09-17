/* ************************************************************************** */

/*
    Application: TrackFit
    File name: ProgressCircle.js
*/

/* ************************************************************************** */

import React from "react";

import classes from "../css/ProgressCircleStyles.module.css";

/* ************************************************************************** */

const ProgressCircle = ({ progress, size = 100, strokeWidth = 10}) => {

    /* ********************************************************************** */

    const center = size / 2;
    const radius = center - strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    /* ********************************************************************** */

    return (
        <svg 
                width = { size } 
                height = { size }>
            <circle
                cx = { center }
                cy = { center }
                r = { radius }
                strokeWidth = { strokeWidth }
                className = { classes.backCircle }>
            </circle>
            <circle 
                cx = { center }
                cy = { center }
                r = { radius }
                strokeWidth = { strokeWidth }
                strokeDasharray = { circumference }
                strokeDashoffset = { offset }
                transform={`rotate(-90 ${center} ${center})`}
                className = { classes.frontCircle }>
            </circle>
        </svg>
    );

}

/* ************************************************************************** */


export default ProgressCircle;