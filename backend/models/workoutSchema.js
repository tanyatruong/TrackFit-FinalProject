/* ************************************************************************** */

/*
    Application: TrackFit
    File name: workoutSchema.js
*/

/* ************************************************************************** */

const mongoose = require('mongoose');

const GoalOrientedUser = require('./goalOrientedUserSchema');
const SupportRoleUser = require('./supportRoleUserSchema');

/* ************************************************************************** */

const WorkoutSchema = new mongoose.Schema({
    workoutName: { type: String, required: true },
    workoutDescription: { type: String, required: true },
    workoutType: { type: String, required: true },
    workoutImage: { type: String, required: true },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: SupportRoleUser,
        required: true
    },
    assignments: [
        {
            assignedTo: {
                type: mongoose.Schema.Types.ObjectId,
                ref: GoalOrientedUser,
                required: false
            },
            assignedBy: {
                type: mongoose.Schema.Types.ObjectId,
                ref: SupportRoleUser,
                required: false
            },
            workoutDate : { type: Date, required: false },
            completedWorkout: { type: Boolean, required: false },
            exerciseProgress: [
                {
                    exerciseId: {
                        type: mongoose.Schema.Types.ObjectId,
                        required: true,
                    },
                    completedSets: { type: Number, required: true },
                    completedReps: { type: Number, required: true }
                }
            ]
        }
    ],
    exercises: [
        {
            exerciseName: { type: String, required: true },
            exerciseDescription: { type: String, required: true },
            exerciseImage: { type: String, required: true },
            totalSets: { type: Number, required: true },
            totalReps: { type: Number, required: true }
        }
    ]
});

/* ************************************************************************** */

module.exports = mongoose.model('workouts', WorkoutSchema);