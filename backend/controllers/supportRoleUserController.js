/* ************************************************************************** */

/*
    Application: TrackFit
    File name: supportRoleUserController.js
*/

/* ************************************************************************** */

const SupportRoleUserService = require("../services/supportRoleUserService");

/* ************************************************************************** */

const SupportRoleUserController = {

    /* ********************************************************************** */
    
    async findSupportRoleUsers(req, res, next) {
        try {
            const result = 
                await SupportRoleUserService.findSupportRoleUsers()
            const resultWithoutPassword = result
                .map(({ supportRoleUserPassword, ...user }) => user);
            res.json(resultWithoutPassword);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async createSupportRoleUser(req, res, next) {
        console.log(`Request received at backend/controllers/
            supportRoleUserController.js. Request body: ${req.body}`);
        try {
            await SupportRoleUserService
                .createSupportRoleUser(req.body);
            const { 
                supportRoleUserPassword, 
                ...dataWithoutPassword 
            } = req.body;
            res.status(201).json({
                message: "Support Role User created successfully!",
                supportRoleUser: dataWithoutPassword
            });
        } catch (err) {
            next (`Error caught at backend/controllers/
                supportRoleUserController.js`, err);
        }
    },

    /* ********************************************************************** */

    async findOneSupportRoleUser(req, res, next) {
        const { supportRoleUserId } = req.params;
        console.log(`Logging id at backend/controllers/
                supportRoleUserController:`, supportRoleUserId);
        try {
            const result = await SupportRoleUserService
                .findOneSupportRoleUser(supportRoleUserId);
            if (!result) {
                return res.status(404)
                    .json({message: "Support Role User not found."})
            }
            const {
                supportRoleUserPassword, 
                ...resultWithoutPassword 
            } = result;
            console.log(`resultWithoutPassword at backend/controllers/
                supportRoleUserController: 
                ${JSON.stringify(resultWithoutPassword, null, 2)}`);
            res.json(resultWithoutPassword);
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async updateOneSupportRoleUser(req, res, next) {
        const { 
            supportRoleUserId 
        } = req.params;
        try {
            await SupportRoleUserService
                .updateOneSupportRoleUser(supportRoleUserId, req.body);
            const { 
                supportRoleUserPassword, 
                ...dataWithoutPassword 
            } = req.body;
            res.status(201).json({
                message: "Support Role User updated successfully!",
                supportRoleUser: dataWithoutPassword
            });
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async deleteOneSupportRoleUser(req, res, next) {
        const { supportRoleUserId } = req.params;
        try {
            const result = await SupportRoleUserService
                .deleteOneSupportRoleUser(supportRoleUserId);
            if (!result) {
                return res.status(404)
                    .json({message: "Support Role User not found."})
            }
            res.status(200)
                .json({message: "SupportRoleUser deleted successfully!"});
        } catch (err) {
            next (err);
        }
    },

    /* ********************************************************************** */

    async findAllClients(req, res, next) {
        const { 
            supportRoleUserId 
        } = req.params;
        console.log(`At /backend/controllers/supportRoleUserController.js. ` +
            `About to find all clients of Support Role User with id: ` +
            `${supportRoleUserId}`
        )
        try {
            const result = 
                await SupportRoleUserService.findAllClients(supportRoleUserId)
            const resultWithoutPassword = result
                .map(({ supportRoleUserPassword, ...user }) => user);
            res.json(resultWithoutPassword);
        } catch (err) {
            next (err);
        }
    }

    /* ********************************************************************** */

}

/* ************************************************************************** */

module.exports = SupportRoleUserController;

/* ************************************************************************** */