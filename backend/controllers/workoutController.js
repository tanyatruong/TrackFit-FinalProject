/* ************************************************************************** */

/*
    Application: TrackFit
    File name: workoutController.js
*/

/* ************************************************************************** */

const WorkoutService = require("../services/workoutService");

/* ************************************************************************** */

const WorkoutController = { 

    /* ********************************************************************** */

    async createWorkout(req, res, next) { 
        try {
            await WorkoutService
                .createWorkout(req.body);
            res.status(201).json({
                message: "Workout created successfully!",
                workout: req.body
            });
        } catch (err) {
            next (`\nError caught at backend/controllers/` +
                `workoutController.js: ${err} \n`);
        } 
    },

    /* ********************************************************************** */

    async findAllWorkouts(req, res, next) {
        try {
            const result = 
                await WorkoutService.findAllWorkouts();
            res.json(result);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async updateOneWorkout(req, res, next) {
        try {
            const { workoutId } = req.params;
            const result = 
                await WorkoutService.updateOneWorkout(workoutId, req.body);
            res.status(200).json(result);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async findWorkoutsByClientId(req, res, next) {
        try {
            const { clientId } = req.params;
            const result = await WorkoutService
                .findWorkoutsByClientId(clientId);
            res.json(result);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async updateWorkoutCompletion(req, res, next) {
        try {
            const { workoutId } = req.params;
            console.log(`At /backend/controllers/workoutController.js. ` +
                `About to update one workout.` +
                `\nWorkout ID: ${ workoutId }` +
                `\nRequest body: ${ JSON.stringify(req.body, null, 2) }\n`);
            const result = 
                await WorkoutService.updateWorkoutCompletion(workoutId, req.body);
            res.status(200).json(result);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async updateSetsAndRepsCompletion(req, res, next) {
        try {
            const { workoutId } = req.params;
            console.log(`At /backend/controllers/workoutController.js. ` +
                `About to update one workout.` +
                `\nWorkout ID: ${ workoutId }` +
                `\nRequest body: ${ JSON.stringify(req.body, null, 2) }\n`);
            const result = 
                await WorkoutService.updateSetsAndRepsCompletion(workoutId, req.body);
            res.status(200).json(result);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */
}

/* ************************************************************************** */

module.exports = WorkoutController;

/* ************************************************************************** */