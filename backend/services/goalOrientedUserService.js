/* ************************************************************************** */

/*
    Application: TrackFit
    File name: goalOrientedUserService.js
*/

/* ************************************************************************** */

const dbPromise = require("../db");
const GoalOrientedUserSchema = require("../models/goalOrientedUserSchema");
const SupportRoleUserSchema = require("../models/supportRoleUserSchema")

/* ************************************************************************** */

const GoalOrientedUserService = {

    /* ********************************************************************** */

    async findGoalOrientedUsers() {
        try {
            const db = await dbPromise;
            return await db.execute(GoalOrientedUserSchema, 'find', {});
        } catch (err) {
            console.error("Error fetching Goal Oriented Users:", err);
            throw err; 
        }
    },

    /* ********************************************************************** */

    async createGoalOrientedUser(data) {
        console.log(`Data received at backend/services/
            goalOrientedUserService.js. Data: ${JSON.stringify(data, null, 2)}`);
        try {
            const db = await dbPromise;
            if (!data.password) {
                throw new Error("Password is required to create a user.");
            }
            const dataInstance = new GoalOrientedUserSchema();
            dataInstance.name = data.name;
            dataInstance.email = data.email;
            dataInstance.password = data.password;
            dataInstance.gender = data.gender;
            dataInstance.dateOfBirth = data.dateOfBirth;
            dataInstance.weightInLb = data.weightInLb;
            dataInstance.fitnessGoal = data.fitnessGoal;
            dataInstance.userType = data.userType;
            dataInstance.assignedFitnessProfessional = 
                data.assignedFitnessProfessional;
            return await db.execute(GoalOrientedUserSchema, 'create', 
                { instance: dataInstance} );
        } catch (err) {
            console.error("Error creating Goal Oriented User:", err); 
        }
    },

    /* ********************************************************************** */

    async findOneGoalOrientedUser(id) {
        try {
            const db = await dbPromise;
            console.log(`At backend/services/goalOrientedUserService.js. 
                Querying database with ID:`, id);
            const result = await db.execute(GoalOrientedUserSchema, 
                'find', { _id: id });
            console.log(`At backend/services/goalOrientedUserService.js. 
                Database result:`, JSON.stringify(result, null, 2));
            return result;
        } catch (err) {
            console.error("Error fetching Goal Oriented User:", err)
        }
    }, 

    /* ********************************************************************** */

    async updateOneGoalOrientedUser(id, data) {
        try {
            const db = await dbPromise;
            return await db.execute(GoalOrientedUserSchema, 'updateOne', 
                { filter: {_id: id}, update: data });
        } catch (err) {
            console.error("Error updating Goal Oriented User:", err)
        }
    },

    /* ********************************************************************** */

    async deleteGoalOrientedUser(id) {
        try {
            const db = await dbPromise;
            return await db.execute(GoalOrientedUser, 'delete', 
                {_id : id});
        } catch (err) {
            console.error("Error deleting Goal Oriented User:", err);
        }
    },

    /* ********************************************************************** */

    async assignFitnessProfessional() {
        try {
            console.log(`\nStarting work to assign fitness professional at 
                /backend/services/goalOrientedUserService.js.\n`);
            const db = await dbPromise;
            const result =  await SupportRoleUserSchema
                .find({})
                .populate('assignedGoalOrientedUsers')
                .exec();
            console.log(`\nLogging result at /backend/services
                /goalOrientedUserService.js: ${result}\n`);
            let minClientCount = Infinity;
            let supportRoleUserWithLeastClients = null;
            result.forEach((user) => {
                const amountOfClients = user.assignedGoalOrientedUsers?.length || 0;
                console.log(`${user.name}: ${amountOfClients}`);
                if (amountOfClients < minClientCount) {
                    minClientCount = amountOfClients;
                    supportRoleUserWithLeastClients = user;
                }
            })
            if (supportRoleUserWithLeastClients) {
                console.log(`\nLogging in id of support role user at /backend/ ` +
                    `services/goalOrientedUserService.js: ` +
                    `${supportRoleUserWithLeastClients._id}\n`)
                return supportRoleUserWithLeastClients._id;
            } else {
                console.log(`\nNo support role users available for assignment at /backend/ ` +
                    `services/goalOrientedUserService.js\n`)
                return null;
            }
        } catch (err) {
            console.error(`Error at /backend/services` + 
                `/goalOrientedUserService.js: Could not assign fitness ` +
                `professional:`, err);
            throw err; 
        }
    }

    /* ********************************************************************** */
};

/* ************************************************************************** */

module.exports = GoalOrientedUserService; 

/* ************************************************************************** */