/* ************************************************************************** */

/*
    Application: TrackFit
    File name: WorkoutPage.js
*/

/* ************************************************************************** */

import React, { useEffect, useState } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate, useLocation } from "react-router-dom";

import ProgressCircle from "./ProgressCircle";
import WorkoutService from "../services/workoutService";

import classes from "../css/WorkoutPageStyles.module.css";

/* ************************************************************************** */

function WorkoutPage() {

    /* ********************************************************************** */

    const { auth, isUserAuthenticated } = useAuth();
    const location = useLocation();
    const { workout } = location.state || {};
    const navigate = useNavigate();
    const [expanded, setExpanded] = useState({});
    const [exercises, setExercises] = useState([]);

    /* ********************************************************************** */

    if (!workout) {
        console.error(`Error ar /frontend/src/components/WorkoutPage.js: ` +
            `Workout not found.`); 
    }

    /* ********************************************************************** */

    useEffect(() => {
        
        const isAuthenticated = isUserAuthenticated();

        if (!isAuthenticated) {
            console.error("User is not authenticated. Redirecting to login...");
            navigate('/login'); 
            return;
        }

        if(workout && workout.exercises && Array.isArray(workout.exercises)) {
            const initialExercises = workout.exercises.map((exercise) => {
                const progress = workout.exerciseProgress.find(
                    (prog) => prog.exerciseId === exercise._id
                );
    
                return {
                    ...exercise,
                    completedSets: progress?.completedSets || 0,
                    completedReps: progress?.completedReps || 0,
                };
            });
            setExercises(initialExercises);
        }
    }, [auth, isUserAuthenticated, navigate]);

    /* ********************************************************************** */

    const handleSetChange = (index, newSets) => {
        setExercises((prevExercises) =>
            prevExercises.map((exercise, i) =>
                i === index
                    ? {...exercise, completedSets: newSets}
                    : exercise 
            )
         );
    };

    const handleRepChange = (index, newReps) => {
        setExercises((prevExercises) =>
            prevExercises.map((exercise, i) =>
                i === index
                    ? { ...exercise, completedReps: newReps }
                    : exercise
            )
        );
    };

    /* ********************************************************************** */

    useEffect(() => {
        const updateSetsAndReps = async() => {
            try {
                const updatedData = {
                    assignments: [
                        {
                            assignedTo: auth.userId,
                            exerciseProgress: exercises.map((exercise) => ({
                                exerciseId: exercise._id,
                                completedSets: exercise.completedSets,
                                completedReps: exercise.completedReps
                            }))
                        }
                    ]
                };
                await WorkoutService(auth)
                    .updateSetsAndRepsCompletion(workout._id, updatedData);
            } catch (err) {
                console.error(`At /frontend/src/components ` +
                    `/WorkoutPage.js. Error updating sets and reps: ` +
                    `${err}`);
            }
        };

        updateSetsAndReps();

    }, [exercises, auth, workout]);

    /* ********************************************************************** */

    const toggleExpand = (index) => {
        setExpanded((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    /* ********************************************************************** */

    return (

        <div className = {classes.wrapper}>
            <div>
                <div className = { classes.workout }>
                    <h1>{ workout.workoutName }</h1>
                    <p>{ workout.assignments[0]?.workoutDate 
                        ? new Date(workout.assignments[0]
                            .workoutDate).toLocaleDateString(
                                "en-CA", {
                                    month: "long",
                                    day: "numeric"
                                }
                            )
                        : "No date available" }
                    </p>
                    <div className = { classes.workoutImageAndDescription }>
                        <p>{ workout.workoutDescription }</p>
                        <img
                            src={workout.workoutImage}
                            alt={workout.workoutName}
                            style={{ width: "200px", height: "auto" }}
                        />
                    </div>
                </div>
                <div>
                    { exercises.length > 0 ? (
                        <ul>
                            { exercises.map((exercise, index) => (
                                <li 
                                        key={ index }
                                        className = {classes.exercisesListItem}>
                                    <div 
                                            className = {classes.expandingContainer}
                                            onClick = {() => toggleExpand(index)}>
                                        <div className = {classes.topOfContainer}>
                                            <div className = { classes.arrowContainer }>
                                                {expanded[index] ? (
                                                    <div className={classes.downArrow}>▲</div>
                                                ) : (
                                                    <div className={classes.upArrow}>▼</div>
                                                )}
                                            </div>
                                            <h3>{exercise.exerciseName}</h3>
                                        </div>
                                        <div>
                                            <p className = {classes.sets}>
                                                {exercise.completedSets} out of {exercise.totalSets} sets<br/>completed
                                            </p>
                                            <ProgressCircle 
                                                progress = { exercise.totalSets > 0
                                                    ? (exercise.completedSets * 100) / exercise.totalSets 
                                                    : 0 }
                                                size = { 70 }
                                                strokeWidth={ 12 }>
                                            </ProgressCircle>
                                        </div>
                                    </div>
                                    {expanded[index] && (
                                        <div className = {classes.bottomOfContainer}>
                                            <div className = {classes.inside}>
                                                <p>
                                                    {exercise.exerciseDescription}
                                                </p>
                                                <img
                                                    src={exercise.exerciseImage}
                                                    alt={exercise.exerciseName}
                                                    style={{ width: "200px", height: "auto" }}
                                                />
                                                <p>Total Sets: {exercise.totalSets}</p>
                                                <label htmlFor = "completedSets">Completed Sets:</label>
                                                <input 
                                                    name = "completedSets"
                                                    type = "number"
                                                    value = { exercise.completedSets }
                                                    min = "0"
                                                    max = { exercise.totalSets }
                                                    onChange = { (e) => 
                                                        handleSetChange(
                                                            index, 
                                                            Number(e.target.value)
                                                        )
                                                    }
                                                />
                                                <p>Total Reps: {exercise.totalReps}</p>
                                                <label htmlFor = "completedReps">Completed Reps:</label>
                                                <input 
                                                    name = "completedReps"
                                                    type = "number"
                                                    value = { exercise.completedReps }
                                                    min = "0"
                                                    max = { exercise.totalReps }
                                                    onChange = { (e) => 
                                                        handleRepChange(
                                                            index, 
                                                            Number(e.target.value)
                                                        )
                                                    }
                                                />
                                            </div>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No exercises found for this workout.</p>
                    )}
                </div>

            </div>
        </div>

    );


}

/* ************************************************************************** */

export default WorkoutPage;

/* ************************************************************************** */
