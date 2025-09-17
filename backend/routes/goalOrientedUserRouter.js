/* ************************************************************************** */

/*
    Application: TrackFit
    File name: goalOrientedUserRouter.js
*/

/* ************************************************************************** */

const express = require("express");

const GoalOrientedUserController = 
    require("../controllers/goalOrientedUserController");

/* ************************************************************************** */

const router = express.Router();

/* ************************************************************************** */

router
    .route("/assignfitnessprofessional")
    .get(GoalOrientedUserController.assignFitnessProfessional);

router
    .route("/:goalOrientedUserId")
    .get(GoalOrientedUserController.findOneGoalOrientedUser)
    .patch(GoalOrientedUserController.updateOneGoalOrientedUser)
    .delete(GoalOrientedUserController.deleteOneGoalOrientedUser);

router
    .route("/")
    .get(GoalOrientedUserController.findGoalOrientedUsers)
    .post(GoalOrientedUserController.createGoalOrientedUser);



/* ************************************************************************** */

module.exports = router;

/* ************************************************************************** */