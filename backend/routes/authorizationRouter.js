/* ************************************************************************** */

/*
    Application: TrackFit
    File name: authorizationRouter.js
*/

/* ************************************************************************** */

const express = require("express");

const AuthorizationController = 
    require("../controllers/authorizationController");

/* ************************************************************************** */

const router = express.Router();

/* ************************************************************************** */

router
    .route("/login")
    .post(AuthorizationController.login);

router
    .route("/logout")
    .get(AuthorizationController.logout);

/* ************************************************************************** */

module.exports = router;

/* ************************************************************************** */