/* ************************************************************************** */

/*
    Application: TrackFit
    File name: WorkoutListPage.js
*/

/* ************************************************************************** */

import React, { useEffect, useState } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate } from "react-router-dom";

import WorkoutService from "../services/workoutService";

import classes from "../css/WorkoutListPageStyles.module.css";

/* ************************************************************************** */

function WorkoutListPage() {

    const { auth, isUserAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [workouts, setWorkouts] = useState([]);
    const [checked, setChecked] = useState({});
    const [userInteraction, setUserInteraction] = useState(false);

    useEffect(() => {
        
        const isAuthenticated = isUserAuthenticated();

        if (!isAuthenticated) {
            console.error("User is not authenticated. Redirecting to login...");
            navigate('/login'); 
            return;
        }

        const fetchWorkouts = async() => {

            console.log(`At /frontend/src/components/WorkoutListPage.js. ` +
                `Starting to fetch workouts recommended to Goal-Oriented ` +
                `User with id: ${auth.userId}`);

            const result = await WorkoutService(auth)
                .findWorkoutsByClientId(auth.userId);

            if (result && Array.isArray(result)) {
                
                const workouts = result.map(workout => {

                    const workoutObj = workout.toObject 
                        ? workout.toObject() 
                        : workout;

                    const completedWorkout = workoutObj.assignments.some(
                        (assignment) => 
                            assignment.assignedTo?.toString() === auth.userId && 
                                assignment.completedWorkout
                    );

                    const currentAssignment = workoutObj.assignments.find(
                        (assignment) => assignment.assignedTo?.toString() === auth.userId
                    );

                    return {
                        ...workoutObj,
                        completedWorkout,
                        assignments: workoutObj.assignments,
                        exerciseProgress: currentAssignment?.exerciseProgress || []
                    };
                });

                const initialCheckedState = {};

                workouts.forEach(workout => {
                    initialCheckedState[workout._id] = workout.completedWorkout;
                });
                
                setWorkouts(workouts);
                setChecked(initialCheckedState);

            } else {
                console.error(`Error at frontend/src/components` +
                    `/WorkoutListPage.js: No workouts found.`);
            }
        }

        fetchWorkouts();

    }, [auth, isUserAuthenticated, navigate]);

    const handleCheckmarkClick = (workoutId) => {
        setUserInteraction(true);
        setChecked((prevChecked) => ({
            ...prevChecked,
            [workoutId]: !prevChecked[workoutId],
        }));
    };

    useEffect(() => {

        if(!userInteraction) {
            return;
        }

        const updateCompletedWorkout = async(workoutId) => {

            try {
                const updatedData = {
                    assignments: [
                        {
                            assignedTo: auth.userId,
                            completedWorkout: checked[workoutId]
                        },
                    ],
                };
    
                console.log("Updating workout with data:", updatedData);
    
                const result = await WorkoutService(auth)
                    .updateWorkoutCompletion(workoutId, updatedData);
    
                if (result?.message === "Workout updated successfully!") {
                    console.log(`Workout ${workoutId} marked as ` +
                        `completed: ${checked[workoutId]}`);
                    setWorkouts((prevWorkouts) =>
                        prevWorkouts.map((workout) =>
                            workout._id === workoutId
                                ? { ...workout, completedWorkout: checked[workoutId] }
                                : workout
                        )
                    );
                } else {
                    console.error("Failed to update workout:", result?.message);
                }
            } catch (err) {
                console.error(`Error at frontend/src/components` +
                    `/WorkoutListPage.js: Could not update workout.`);
            }
        };

        Object.keys(checked).forEach((workoutId) => {
            if (checked[workoutId] !== undefined) {
                updateCompletedWorkout(workoutId);
            }
        });

    }, [checked, auth, userInteraction]);

    return (
        <div className = {classes.wrapper} >
            <div>
                <h1>My Workouts</h1>
            </div>
            <div className = {classes.workoutList}> 
                { workouts.length > 0 ? (
                    <ul>
                        {workouts.map((workout, index) => (
                            <li key={workout._id || index}
                                className = {classes.workout}>
                                <div className = { classes.checkmarkAndTitle }> 
                                <button
                                    className={`${classes.checkmarkButton} ${checked[workout._id] 
                                        ? classes.checkmarkButtonChecked 
                                        : ""}`}
                                    onClick={() => handleCheckmarkClick(workout._id)}>
                                        {checked[workout._id] ? "✓" : ""}
                                </button>
                                    <h4 onClick = { () => 
                                        navigate(`/workoutpage/${auth.userId}/${workout._id}`,
                                            { state: { workout } } 
                                        )
                                    }>{workout.workoutName}</h4>
                                </div>
                                
                                <img 
                                    src={workout.workoutImage} 
                                    alt={`Workout: ${workout.workoutName}`} 
                                    style={{ width: "200px", height: "auto" }} 
                                />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No workouts recommended yet.</p>
                )}
            </div>
        </div>
    );
}

/* ************************************************************************** */

export default WorkoutListPage;

/* ************************************************************************** */
