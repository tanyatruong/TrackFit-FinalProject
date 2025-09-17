/* ************************************************************************** */

/*
    Application: TrackFit
    File name: authorizationController.js
*/

/* ************************************************************************** */

const jwt = require("jsonwebtoken"); 

const dbPromise = require("../db");
const SupportRoleUserSchema = require("../models/supportRoleUserSchema");
const GoalOrientedUserSchema = require("../models/goalOrientedUserSchema");



/* ************************************************************************** */


const AuthorizationController = {
    
    async login(req, res) {
        try {

            const db = await dbPromise;
            let user = await db.execute(SupportRoleUserSchema, "find", {
                "email": req.body.email
            }).then(users => users[0]);
            
            if (!user) {
                user = await db.execute(GoalOrientedUserSchema, "find", {
                    "email": req.body.email
                }).then(users => users[0]);
            } 
            if (!user) {
                return res.status(401).json({error: "User not found."});
            }

            if (!user.authenticate(req.body.password)) {
                return res.status(401).json({ 
                    error: "Email and password entered do not match." 
                });
            }

            const jwtSecret = req.app.locals.jwtSecret;

            const token = jwt.sign({ _id: user._id }, jwtSecret);

            const oneHourInMilliseconds = 3_600_000;
            const cookieExpiryDate = new Date(Date.now() + oneHourInMilliseconds);

            res.cookie('tokenCookie', token, { expires: cookieExpiryDate });

            return res.json({
                token,
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    userType: user.userType
                }
            });

        } catch(err) {
            console.error(`Error caught at backend/controllers
                /authorizationController.js`, err);
        }
    },

    async logout (req, res) {
        try {
            console.log(`At /backend/controllers/authorizationController.js. ` +
                `About to clear cookie.`)
            res.clearCookie("tokenCookie", { path: "/" });
            console.log(`At /backend/controllers/authorizationController.js. ` +
                `Cookie cleared successfully!`);
            return res.status(200).json({
                message: "User successfully signed out!"
            });
        } catch (err) {
            console.error(`Error at /backend/conrollers` +
                `/authorizationController.js: ${err}`);
            return res.status(500).json({ error: "Failed to log out" });
        }
    }
}

module.exports = AuthorizationController;