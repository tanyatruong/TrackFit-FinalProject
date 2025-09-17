/* ************************************************************************** */

/*
    Application: TrackFit
    File name: supportRoleUserService.js
*/

/* ************************************************************************** */

const dbPromise = require("../db");
const SupportRoleUserSchema = require("../models/supportRoleUserSchema");
const GoalOrientedUserSchema = require("../models/goalOrientedUserSchema");

/* ************************************************************************** */

const SupportRoleUserService = {

    /* ********************************************************************** */

    async findSupportRoleUsers() {
        try {
            const db = await dbPromise;
            return await db.execute(SupportRoleUserSchema, 'find', {});
        } catch (err) {
            console.error("Error fetching Support Role Users:", err);
            throw err; 
        }
    },

    /* ********************************************************************** */

    async createSupportRoleUser(data) {
        console.log(`Data received at backend/services/
            supportRoleUserService.js. Data: ${JSON.stringify(data, null, 2)}`);
        try {
            const db = await dbPromise;
            if (!data.password) {
                throw new Error("Password is required to create a user.");
            }
            const dataInstance = new SupportRoleUserSchema();
            dataInstance.name = data.name;
            dataInstance.email = data.email;
            dataInstance.password = data.password;
            dataInstance.gender = data.gender;
            dataInstance.dateOfBirth = data.dateOfBirth;
            dataInstance.areaOfExpertise = data.areaOfExpertise;
            dataInstance.userType = data.userType;
            return await db.execute(SupportRoleUserSchema, 'create', 
                { instance: dataInstance} );
        } catch (err) {
            console.error("Error creating Support Role User:", err); 
        }
    },

    /* ********************************************************************** */

    async findOneSupportRoleUser(id) {
        try {
            const db = await dbPromise;
            console.log(`At backend/services/supportRoleUserService.js. 
                Querying database with ID:`, id);
            const result = await db.execute(SupportRoleUserSchema, 
                'find', { _id: id });
            console.log(`At backend/services/supportRoleUserService.js. 
                Database result:`, JSON.stringify(result, null, 2));
            return result;
        } catch (err) {
            console.error("Error fetching Support Role User:", err)
        }
    }, 

    /* ********************************************************************** */

    async updateOneSupportRoleUser(id, data) {
        try {
            const db = await dbPromise;
            return await db.execute(SupportRoleUserSchema, 'updateOne', 
                { filter: {_id: id}, update: data });
        } catch (err) {
            console.error("Error updating Support Role User:", err)
        }
    },

    /* ********************************************************************** */

    async deleteSupportRoleUser(id) {
        try {
            const db = await dbPromise;
            return await db.execute(SupportRoleUser, 'delete', 
                {_id : id});
        } catch (err) {
            console.error("Error deleting Support Role User:", err);
        }
    },

    /* ********************************************************************** */

    async findAllClients(id) {
        try {
            const db = await dbPromise;
            return await db.execute(GoalOrientedUserSchema, 'find', 
                { assignedFitnessProfessional: id });
        } catch (err) {
            console.error("Error fetching clients:", err);
            throw err; 
        }
    }

    /* ********************************************************************** */
};

/* ************************************************************************** */

module.exports = SupportRoleUserService; 

/* ************************************************************************** */