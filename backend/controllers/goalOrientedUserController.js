/* ************************************************************************** */

/*
    Application: TrackFit
    File name: goalOrientedUserController.js
*/

/* ************************************************************************** */

const GoalOrientedUserService = require("../services/goalOrientedUserService");

/* ************************************************************************** */

const GoalOrientedUserController = {

    /* ********************************************************************** */
    
    async findGoalOrientedUsers(req, res, next) {
        try {
            const result = 
                await GoalOrientedUserService.findGoalOrientedUsers()
            const resultWithoutPassword = result
                .map(({ goalOrientedUserPassword, ...user }) => user);
            res.json(resultWithoutPassword);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async createGoalOrientedUser(req, res, next) {
        console.log(`Request received at backend/controllers/
            goalOrientedUserController.js. Request body: ${req.body}`);
        try {
            await GoalOrientedUserService
                .createGoalOrientedUser(req.body);
            const { 
                goalOrientedUserPassword, 
                ...dataWithoutPassword 
            } = req.body;
            res.status(201).json({
                message: "Goal Oriented User created successfully!",
                goalOrientedUser: dataWithoutPassword
            });
        } catch (err) {
            next (`Error caught at backend/controllers/
                goalOrientedUserController.js`, err);
        }
    },

    /* ********************************************************************** */

    async findOneGoalOrientedUser(req, res, next) {
        const { goalOrientedUserId } = req.params;
        console.log(`Logging id at backend/controllers/
            goalOrientedUserController.js:`, goalOrientedUserId);
        try {
            const result = await GoalOrientedUserService
                .findOneGoalOrientedUser(goalOrientedUserId);
            if (!result) {
                return res.status(404)
                    .json({message: "Goal Oriented User not found."})
            }
            const {
                goalOrientedUserPassword, 
                ...resultWithoutPassword 
            } = result;
            console.log(`resultWithoutPassword at backend/controllers/
                goalOrientedUserController: 
                ${JSON.stringify(resultWithoutPassword, null, 2)}`);
            res.json(resultWithoutPassword);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async updateOneGoalOrientedUser(req, res, next) {
        try {
            await GoalOrientedUserService
                .updateOneGoalOrientedUser(req.body);
            const { 
                goalOrientedUserPassword, 
                ...dataWithoutPassword 
            } = req.body;
            res.status(201).json({
                message: "Goal Oriented User updated successfully!",
                goalOrientedUser: dataWithoutPassword
            });
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async deleteOneGoalOrientedUser(req, res, next) {
        const { goalOrientedUserId } = req.params;
        try {
            const result = await GoalOrientedUserService
                .deleteOneGoalOrientedUser(goalOrientedUserId);
            if (!result) {
                return res.status(404)
                    .json({message: "Goal Oriented User not found."})
            }
            res.status(200)
                .json({message: "Goal Oriented User deleted successfully!"});
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async assignFitnessProfessional(req, res, next) {
        try {
            console.log(`\nReceived request to assign fitness professional ` +
                `at /backend/controllers/goalOrientedUserController.js.\n`);
            const result = 
                await GoalOrientedUserService.assignFitnessProfessional();
            if (result) {
                console.log(`\nLogging result at /backend/controllers` +
                    `/goalOrientedUserController.js: ${result}\n`);
                res.json({ supportRoleUserId: result});
            } else {
                res.status(404).json({ 
                    message: "No support role users found." 
                });
            }
        } catch (err) {
            next (err);
        }
    }

}

/* ************************************************************************** */

module.exports = GoalOrientedUserController;

/* ************************************************************************** */