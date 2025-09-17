/* ************************************************************************** */

/*
    Application: TrackFit
    File name: supportRoleUserRouter.js
*/

/* ************************************************************************** */

const express = require("express");

const SupportRoleUserController = 
    require("../controllers/supportRoleUserController");

/* ************************************************************************** */

const router = express.Router();

/* ************************************************************************** */

router 
    .route("/:supportRoleUserId/findallclients")
    .get(SupportRoleUserController.findAllClients);

router
    .route("/:supportRoleUserId")
    .get(SupportRoleUserController.findOneSupportRoleUser)
    .patch(SupportRoleUserController.updateOneSupportRoleUser)
    .delete(SupportRoleUserController.deleteOneSupportRoleUser);

router
    .route("/")
    .get(SupportRoleUserController.findSupportRoleUsers)
    .post(SupportRoleUserController.createSupportRoleUser);

/* ************************************************************************** */

module.exports = router;

/* ************************************************************************** */