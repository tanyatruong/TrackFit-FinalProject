/* ************************************************************************** */

/*
    Application: TrackFit
    File name: RecommendWorkoutPage.js
*/

/* ************************************************************************** */

import React, { useEffect, useState } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate, useLocation } from "react-router-dom";
import WorkoutService from "../services/workoutService";

import classes from "../css/RecommendWorkoutPageStyles.module.css";

/* ************************************************************************** */

function RecommendWorkoutPage() {

    /* ********************************************************************** */

    const { auth, isUserAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { client } = location.state || {};

    const [userWorkouts, setUserWorkouts] = useState([]);
    const [otherWorkouts, setOtherWorkouts] = useState([]);

    const [selectedWorkout, setSelectedWorkout] = useState(null);
    const [workoutDate, setWorkoutDate] = useState("");
    const [newAssignment, setNewAssignment] = useState([]);

    const [successMessage, setSuccessMessage] = useState("");
    

    /* ********************************************************************** */

    if (!client) {
        console.error(`\nError ar /frontend/src/components/` + 
            `RecommendWorkoutPage.js: Client not found.\n`); 
    }

    /* ********************************************************************** */

    useEffect(() => {
        
        const isAuthenticated = isUserAuthenticated();

        if (!isAuthenticated) {
            console.error("User is not authenticated. Redirecting to login...");
            navigate('/login'); 
            return;
        }

        const fetchWorkouts = async () => {
            try {
                console.log(`\nStarting to fetch workouts at /frontend/src/` +
                    `components/RecommendWorkoutPage.js.\n`);
                const result = await WorkoutService(auth)
                    .findAllWorkouts();
                console.log(`\nResult received at frontend/src/` +
                    `components/RecommendWorkoutPage.js: ` +
                    `${JSON.stringify(result, null, 2)}\n`);
                if (result && Array.isArray(result)) {
                    const plainWorkouts = result.map(workout => 
                        workout.toObject ? workout.toObject() : workout);
                    const userWorkouts = plainWorkouts.filter(workout => 
                        workout.createdBy === auth.userId);
                    const otherWorkouts = plainWorkouts.filter(workout => 
                        workout.createdBy !== auth.userId);
                    setUserWorkouts(userWorkouts);
                    setOtherWorkouts(otherWorkouts);
                } else {
                    console.error(`\nError at frontend/src/components` +
                        `/RecommendWorkoutPage.js: No workouts found in ` + 
                        `the response.\n`);
                }
            } catch (err) {
                console.error(`\nError fetching workouts: ${err}\n`);
            }
        };

        fetchWorkouts();

    }, [auth, isUserAuthenticated, navigate]);

    /* ********************************************************************** */

    useEffect(() => {
        if (selectedWorkout && workoutDate) {
            setNewAssignment({
                assignedTo: client._id,
                assignedBy: auth.userId,
                workoutDate,
                completedWorkout: false,
                exerciseProgress: selectedWorkout.exercises.map((exercise) => ({
                    exerciseId: exercise.id,
                    completedSets: 0,
                    completedReps: 0
                }))
            });
        }
    }, [selectedWorkout, workoutDate, client, auth.userId ]);

    useEffect(() => {
        if(successMessage){
            console.log(`AAA ${successMessage}`);
        }
    }, [successMessage]);

    /* ********************************************************************** */

    const handleRecommendClick = (workout) => {
        setSelectedWorkout(workout);
        setWorkoutDate("");
        setNewAssignment([]);
        setSuccessMessage("");
    };

    /* ********************************************************************** */

    const handleDateChange = (event) => {
        setWorkoutDate(event.target.value);
    };

    /* ********************************************************************** */

    const handleSubmit = async() => {
        if (!newAssignment){
            console.error(`Error at /frontend/src/components` +
                `/RecommendWorkoutPage.js: No assignment.`);
            return;
        }
        if (!workoutDate) {
            alert("Please select a date.");
            return;
        }
        console.log(`\nStarting to update workout with new assignment at ` +
            `/frontend/src/components/RecommendWorkoutPage.js with workout ` +
            `id: ${selectedWorkout._id} and assignment: ` + 
            `${JSON.stringify(newAssignment, null, 2)}\n`);
        try {
            const result = await WorkoutService(auth).updateOneWorkout(
                selectedWorkout._id, { assignments: [newAssignment] });
            console.log("Response from backend:", result);
            if (result) {
                setSuccessMessage(result);
                console.log(`At /frontend/src/components` +
                    `/RecommendWorkoutPage.js: Message: ${successMessage}`);
            }
        } catch (err) {
            console.error("Error recommending workout:", err);
        }
    };

    /* ********************************************************************** */

    const renderWorkoutList = (workouts) => {
        return (
            <ul>
                { workouts.map((workout, index) => (
                    <li key={workout._id || index}
                        className = {classes.workout}>
                        <h4>{workout.workoutName}</h4>
                        <p><strong>Workout Description:</strong> {workout.workoutDescription}</p>
                        <p><strong>Workout Type:</strong> {workout.workoutType}</p>
                        <img 
                            src={workout.workoutImage} 
                            alt={`Workout: ${workout.workoutName}`} 
                            style={{ width: "200px", height: "auto" }} 
                        />
                        <h3>Exercises:</h3>
                        { workout.exercises && workout.exercises.length > 0 ? (
                            <ul>
                                {workout.exercises.map((exercise, exIndex) => (
                                    <li key={exercise._id || exIndex}>
                                        <p><strong>Exercise Name:</strong> {exercise.exerciseName}</p>
                                        <p><strong>Exercise Description:</strong> {exercise.exerciseDescription}</p>
                                        <img 
                                            src={exercise.exerciseImage} 
                                            alt={`Exercise: ${exercise.exerciseName}`} 
                                            style={{ width: "150px", height: "auto" }} 
                                        />
                                        <p><strong>Total Sets:</strong> {exercise.totalSets}</p>
                                        <p><strong>Total Reps:</strong> {exercise.totalReps}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No exercises found.</p>
                        )}
                        <div className = {classes.recommendWorkoutButton}>
                            <button onClick = {() => handleRecommendClick(workout)}> 
                                Recommend Workout
                            </button>
                        </div>
                        {selectedWorkout && selectedWorkout._id === workout._id && (
                            <div className={classes.window}>
                                <p>Enter date:</p>
                                <input
                                    type="date"
                                    value={workoutDate}
                                    onChange={handleDateChange}
                                />
                                <button onClick={handleSubmit}>Recommend</button>
                                <button onClick={() => setSelectedWorkout(null)}>
                                    Cancel
                                </button>
                            </div>
                        )}
                        { selectedWorkout && selectedWorkout._id === workout._id && successMessage &&
                            <div>
                                <p>{successMessage}</p>
                            </div>
                        }
                    </li>
                ))}
            </ul>
        );
    }

    /* ********************************************************************** */

    return (
        <div className = { classes.wrapper }>
            <div>
                <h1>Recommend Workout</h1>
            </div>
            <div className = {classes.createNewWorkoutButton}>
                <button onClick = { () => 
                        navigate(`/createworkoutpage/${auth.userId}/${client._id}`,
                            { state: { client } })}>
                    Create a New Workout
                </button>
            </div>
            <div>
                <h2>Workouts I have Created:</h2>
            </div>
            <div className = {classes.workoutList}>
                { userWorkouts.length > 0 ? (
                    renderWorkoutList(userWorkouts)
                ) : (
                    <p>No workouts found.</p>
                )}
            </div>
            <div>
                <h2>Workouts Others have Created:</h2>
            </div>
            <div className = {classes.workoutList}>
                { otherWorkouts.length > 0 ? (
                    renderWorkoutList(otherWorkouts)
                ) : (
                    <p>No workouts found.</p>
                )}
            </div>
        </div>
    );

    /* ********************************************************************** */

}


/* ************************************************************************** */

export default RecommendWorkoutPage;

/* ************************************************************************** */