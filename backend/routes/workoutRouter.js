/* ************************************************************************** */

/*
    Application: TrackFit
    File name: workoutRouter.js
*/

/* ************************************************************************** */

const express = require("express");

const WorkoutController = 
    require("../controllers/workoutController");

/* ************************************************************************** */

const router = express.Router();

/* ************************************************************************** */

router
    .route("/getbyclientid/:clientId")
    .get(WorkoutController.findWorkoutsByClientId);

router 
    .route("/setandrepcompletion/:workoutId")
    .patch(WorkoutController.updateSetsAndRepsCompletion);

router
    .route("/completion/:workoutId")
    .patch(WorkoutController.updateWorkoutCompletion);

router
    .route("/:workoutId")
    .patch(WorkoutController.updateOneWorkout);

router
    .route("/")
    .get(WorkoutController.findAllWorkouts)
    .post(WorkoutController.createWorkout);

/* ************************************************************************** */

module.exports = router;

/* ************************************************************************** */