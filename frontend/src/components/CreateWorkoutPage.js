/* ************************************************************************** */

/*
    Application: TrackFit
    File name: CreateWorkoutPage.js
*/

/* ************************************************************************** */

import React, { useEffect, useState, useRef } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate, useLocation } from "react-router-dom";
import WorkoutService from "../services/workoutService";

import classes from "../css/CreateWorkoutPageStyles.module.css";

/* ************************************************************************** */

function CreateWorkoutPage() {

    /* ********************************************************************** */

    const { auth, isUserAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const { client } = location.state || {};
    const workoutFileInputRef = useRef(null);
    const workoutService = WorkoutService(auth);

    /* ********************************************************************** */

    const [data, setData] = useState({
        workoutName: "",
        workoutDescription: "",
        workoutType: "",
        workoutImage: null,
        createdBy: auth.userId,
        exercises: []
    });

    const [exercises, setExercises] = useState([]);

    const [dataError, setDataError] = useState(null);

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

        setData((prevData) => ({
            ...prevData,
            exercises: exercises
        }));

    }, [auth, isUserAuthenticated, navigate, exercises]);

    /* ********************************************************************** */

    const handleDataUpdate = (event) => {
        
        const { name, files, value } = event.target;

        if (name === "workoutImage") {
            
            if (files && files.length > 0) {
            
                const reader = new FileReader();
                const file = files[0];

                reader.onloadend = () => {

                    setData((prevData) => ({
                        ...prevData,
                        [name]: reader.result
                    }));
                };

                reader.readAsDataURL(file);

            }
        } else {

            setData((prevData) => ({
                ...prevData,
                [name]: value
            }));

        }

    };

    /* ********************************************************************** */

    const handleExerciseChange = (index, event) => {

        const { name, value, files } = event.target;
        const updatedExercises = [...exercises];

        if (name === "exerciseImage" && files.length > 0) {
            
            const reader = new FileReader();
            const file = files[0];

            reader.onloadend = () => {
                updatedExercises[index][name] = reader.result;
                setExercises(updatedExercises);
            };

            reader.readAsDataURL(file);
        } else {
            updatedExercises[index][name] = value;
            setExercises(updatedExercises);
        }
    };

    /* ********************************************************************** */

    const addExerciseFields = () => {
        setExercises([...exercises, {
            exerciseName: "",
            exerciseDescription: "",
            exerciseImage: null,
            totalSets: "",
            totalReps: "",
            imageRef: null
        }]);
    };

    /* ********************************************************************** */

    const removeExerciseField = (index) => {
        const updatedExercises = exercises.filter((_, i) => i !== index);
        setExercises(updatedExercises);
    };

    /* ********************************************************************** */

    const handleFocus = (event) => {
        if (event.target.name === "totalSets" || 
                event.target.name === "totalReps") {
            event.target.type = "number";
        }
    };

    const handleBlur = (event) => {
        if (!event.target.value) {
            if (event.target.name === "totalSets") {
                event.target.type = "text";
                event.target.placeholder = "Total Sets";
            } else if (event.target.name === "totalReps") {
                event.target.type = "text";
                event.target.placeholder = "Total Reps";
            }
        }
    };

    /* ********************************************************************** */

    const handleSubmit = async(event) => {

        event.preventDefault();
        
        if (!data.workoutName || !data.workoutDescription || !data.workoutType 
                || !data.workoutImage) {
            setDataError("Please complete all the workout fields.");
            return;
        }

        if (exercises.some(ex => !ex.exerciseName || !ex.exerciseDescription || 
                ex.totalSets === 0 || ex.totalReps === 0)) {
            setDataError("Please complete all the exercise fields.");
            return;
        }

        const formattedExercises = exercises.map((exercise) => ({
            ...exercise,
            totalSets: parseInt(exercise.totalSets, 10),
            totalReps: parseInt(exercise.totalReps, 10)
        }));

        const clearData = {
            ...data,
            exercises: formattedExercises.map(({ imageRef, ...rest }) => rest)
        };

        console.log(`\nAt /frontend/src/components/RecommendWorkoutPage.js. ` +
            `Starting creation of workout with data: ` +
            `${JSON.stringify(clearData, null, 2)}\n`);

        try {
            const result = await 
                workoutService.createWorkout(clearData);
            if (result && 
                    result === "Workout created successfully!") {
                navigate(`/recommendworkoutpage/${auth.userId}/${client._id}`,
                    { state: { client } });
            }
        } catch (err) {
            setDataError("An error occurred. Please try again.");
        }
    }

    /* ********************************************************************** */

    return (
        <div className = { classes.wrapper }>
            <div>
                <h1>Create New Workout:</h1>
            </div>
            <div className = { classes.error }> 
                {dataError && <p> { dataError } </p>} 
            </div>
            <div>
                <form className = { classes.form }> 
                    <input 
                        id = "workoutName"
                        name = "workoutName" 
                        onChange = { handleDataUpdate }
                        placeholder = "Workout Name"
                        required
                        type = "text" 
                        value = { data.workoutName }/>
                    <input 
                        id = "workoutDescription"
                        name = "workoutDescription" 
                        onChange = { handleDataUpdate }
                        placeholder = "Workout Description"
                        required
                        type = "text" 
                        value = { data.workoutDescription }/>
                    <input 
                        id = "workoutType"
                        name = "workoutType" 
                        onChange = { handleDataUpdate }
                        placeholder = "Workout Type"
                        required
                        type = "text" 
                        value = { data.workoutType }/>
                    <div className = { classes.fileWrapper }>
                        <input 
                            id = "workoutImage"
                            name = "workoutImage" 
                            onChange = { handleDataUpdate }
                            placeholder = "Workout Image"
                            required
                            type = "file"
                            accept = "image/*"
                            style = {{ display: "none" }}
                            ref = { workoutFileInputRef }/>
                        <div
                                className = {classes.workoutImageButton}
                                onClick = { () => workoutFileInputRef.current.click()}>
                            {data.workoutImage ? "Change Image" : 
                                "Upload Workout Image"}
                        </div>
                    </div>
                    {data.workoutImage && (
                        <div>
                            <img 
                                src = {data.workoutImage} 
                                alt = "Workout Image Preview"/>
                        </div>
                    )}
                    <div>

                        <h2>Exercises:</h2>
                        
                        {exercises.map((exercise, index) => (
                            <div key={index} className = { classes.exerciseContainer }>
                                <input
                                    id={`exerciseName-${index}`}
                                    name="exerciseName"
                                    onChange={(e) => handleExerciseChange(index, e)}
                                    placeholder="Exercise Name"
                                    required
                                    type="text"
                                    value={exercise.exerciseName}/>
                                <input
                                    id={`exerciseDescription-${index}`}
                                    name="exerciseDescription"
                                    onChange={(e) => handleExerciseChange(index, e)}
                                    placeholder="Exercise Description"
                                    required
                                    type="text"
                                    value={exercise.exerciseDescription}/>
                                <div className = { classes.fileWrapper }>
                                    <input
                                        id={`exerciseImage-${index}`}
                                        name="exerciseImage"
                                        onChange={(e) => handleExerciseChange(index, e)}
                                        placeholder = "Exercise Image"
                                        required
                                        type = "file"
                                        accept = "image/*"
                                        style = {{ display: "none" }}
                                        ref = {(el) => (exercise.imageRef = el)}/>
                                    <div
                                            className={classes.exerciseImageButton}
                                            onClick={() => exercise.imageRef.click()}>
                                        {exercise.exerciseImage ? "Change Image" 
                                            : "Upload Exercise Image"}
                                    </div>
                                </div>
                                {exercise.exerciseImage && (
                                    <div>
                                        <img 
                                            src = {exercise.exerciseImage} 
                                            alt = "Exercise Image Preview"/>
                                    </div>
                                )}
                                <input
                                    id={`totalSets-${index}`}
                                    name="totalSets"
                                    onChange={(e) => handleExerciseChange(index, e)}
                                    onFocus = { handleFocus }
                                    onBlur = { handleBlur }
                                    placeholder="Total Sets"
                                    required
                                    type="text"
                                    value={exercise.totalSets}/>
                                <input
                                    id={`totalReps-${index}`}
                                    name="totalReps"
                                    onChange={(e) => handleExerciseChange(index, e)}
                                    onFocus = { handleFocus }
                                    onBlur = { handleBlur }
                                    placeholder="Total Reps"
                                    required
                                    type="text"
                                    value={exercise.totalReps}/>
                                <button
                                        type="button"
                                        onClick={() => removeExerciseField(index)}
                                        className = { classes.removeExerciseButton } >
                                    Remove Exercise
                                </button>
                            </div>
                        ))}
                        <button type="button" onClick={addExerciseFields}
                                className = { classes.addExerciseButton }>
                            Add Exercise
                        </button>
                    </div>
                    <div className = { classes.buttons }>
                        <button 
                                className = { classes.createWorkoutButton }
                                onClick = { handleSubmit }>
                            Create Workout
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    /* ********************************************************************** */

}


/* ************************************************************************** */

export default CreateWorkoutPage;

/* ************************************************************************** */