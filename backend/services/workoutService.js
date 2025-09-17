/* ************************************************************************** */

/*
    Application: TrackFit
    File name: workoutService.js
*/

/* ************************************************************************** */

const dbPromise = require("../db");
const WorkoutSchema = require("../models/workoutSchema");

/* ************************************************************************** */

const WorkoutService = {

    /* ********************************************************************** */

    async createWorkout(data) {
        try {
            const db = await dbPromise;
            return await db.execute(WorkoutSchema, 'create', data);
        } catch (err) {
            console.error("Error creating Workout:", err); 
        }
    },

    /* ********************************************************************** */

    async findAllWorkouts() {
        try {
            const db = await dbPromise;
            return await db.execute(WorkoutSchema, 'find', {});
        } catch (err) {
            console.error(`\nError fetching workouts at /backend/services` +
                `/workoutService.js: ${err}\n`);
            throw err; 
        }
    },

    /* ********************************************************************** */

    async updateOneWorkout(workoutId, updatedData) {
        try {
            const db = await dbPromise;

            const isAssignmentUpdate = updatedData.assignments && 
                Array.isArray(updatedData.assignments);

            if (isAssignmentUpdate) {
                const assignmentExists = await db.execute(WorkoutSchema, 'findOne', {
                    filter: {
                        _id: workoutId, 
                        'assignments.assignedTo': updatedData.assignments[0].assignedTo
                    }
                });
                if (assignmentExists) {
                    return { message: "Workout already assigned." };
                }
            }

            const updateQuery = isAssignmentUpdate 
                ? { $push: { assignments: { $each: updatedData.assignments } } }
                : { $set: updatedData };

            const result = await db.execute(WorkoutSchema, 'updateOne', {
                filter: { _id: workoutId }, 
                update: updateQuery
            });

            console.log(`Updated Result: ${JSON.stringify(result, null, 2)}`);

            if(!result.modifiedCount === 0) {
                throw new Error(`At /backend/controllers` +
                    `/workoutController.js. Error updating one workout.`);
            }

            return { message: "Workout updated successfully!" };

        } catch (err) {
            console.error(`\nError updating workout at /backend/services` +
                `/workoutService.js:` +
                `\nMessage: ${err.message}` +
                `\nStack: ${err.stack}` +
                `\nError Details: ${JSON.stringify(err, null, 2)}\n`);
            if (err.errors) {
                console.error(
                    `Mongoose Validation Errors:\n${JSON.stringify(err.errors, null, 2)}\n`
                );
            }
            throw err;
        }
    },

    /* ********************************************************************** */

    async findWorkoutsByClientId(clientId) {
        try {
            const db = await dbPromise;
    
            const result =  await db.execute(WorkoutSchema, 'find', {
                filter: {
                    'assignments.assignedTo': clientId
                }
            });
            return result;
        } catch (err) {
            console.error(`\nError fetching workouts at /backend/services` +
                `/workoutService.js: ${err}\n`);
            throw err; 
        }
    },

    /* ********************************************************************** */

    async updateWorkoutCompletion(workoutId, updatedData) {
        console.log(`\nAbout to update one workout at /backend/services` +
            `/workoutService.js.` +
            `\nWorkout ID: ${workoutId}` +
            `\nData to update: ${ JSON.stringify(updatedData, null, 2) }\n`);
        try {
            const db = await dbPromise;

            const updateQuery = { $set: { 
                "assignments.$[elem].completedWorkout": 
                    updatedData.assignments[0].completedWorkout
            }};

            const result = await db.execute(WorkoutSchema, 'updateOne', {
                filter: { _id: workoutId }, 
                update: updateQuery,
                arrayFilters: [{ "elem.assignedTo": updatedData.assignments[0].assignedTo }]
            });

            if(!result || result.matchedCount === 0) {
                console.error(`Workout not updated.`);
                return { message: "No matching workout found to update."}
            }

            if (result.modifiedCount === 0) {
                console.warn(`No changes were made to the workout as the data was identical.`);
                return { message: "Workout was already up-to-date." };
            }

            return { message: "Workout updated successfully!" };

        } catch (err) {
            console.error(`\nError updating workout at /backend/services` +
                `/workoutService.js:` +
                `\nMessage: ${err.message}` +
                `\nStack: ${err.stack}` +
                `\nError Details: ${JSON.stringify(err, null, 2)}\n`);
            if (err.errors) {
                console.error(
                    `Mongoose Validation Errors:\n${JSON.stringify(err.errors, null, 2)}\n`
                );
            }
            throw err;
        }
    },

    /* ********************************************************************** */

    async updateSetsAndRepsCompletion(workoutId, updatedData) {
        console.log(`\nAbout to update one workout at /backend/services` +
            `/workoutService.js.` +
            `\nWorkout ID: ${workoutId}` +
            `\nData to update: ${ JSON.stringify(updatedData, null, 2) }\n`);
        try {
            const db = await dbPromise;

            const updateQuery = { $set: { 
                "assignments.$[elem].exerciseProgress": 
                    updatedData.assignments[0].exerciseProgress,
            }};

            const result = await db.execute(WorkoutSchema, 'updateOne', {
                filter: { _id: workoutId }, 
                update: updateQuery,
                arrayFilters: [{ "elem.assignedTo": updatedData.assignments[0].assignedTo }]
            });

            if(result.modifiedCount === 0) {
                throw new Error(`At /backend/controllers` +
                    `/workoutController.js. Error updating one workout.`);
            }

            return { message: "Workout updated successfully!" };

        } catch (err) {
            console.error(`\nError updating workout at /backend/services` +
                `/workoutService.js:` +
                `\nMessage: ${err.message}` +
                `\nStack: ${err.stack}` +
                `\nError Details: ${JSON.stringify(err, null, 2)}\n`);
            if (err.errors) {
                console.error(
                    `Mongoose Validation Errors:\n${JSON.stringify(err.errors, null, 2)}\n`
                );
            }
            throw err;
        }
    }

    /* ********************************************************************** */
};

/* ************************************************************************** */

module.exports = WorkoutService; 

/* ************************************************************************** */