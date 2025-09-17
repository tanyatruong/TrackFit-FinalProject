/* ************************************************************************** */

/*
    Application: TrackFit
    File name: goalOrientedUserSchema.js
*/

/* ************************************************************************** */

const mongoose = require('mongoose');
const crypto = require('crypto');

const SupportRoleUser = require('./supportRoleUserSchema');

/* ************************************************************************** */

const GoalOrientedUserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    hashed_password: { type: String, required: true },
    salt: { type: String, required: true},
    gender: { type: String },
    dateOfBirth: { type: Date },
    weightInLb: { type: Number },
    fitnessGoal: { type: String },
    userType: { type: String },
    assignedFitnessProfessional: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: SupportRoleUser,
        required: true
    }
});

/* ************************************************************************** */

GoalOrientedUserSchema.path('hashed_password').validate(function(v) {
    if (this._password && this._password.length < 8) {
        this.invalidate('password', 'Password must be at least 8 characters.');
    }
    if (this.isNew && !this._password) {
        this.invalidate('password', 'Password is required');
    }
}, null);

GoalOrientedUserSchema.virtual('password')
    .set(function(password) {
        if (!password) {
            console.error("No password provided during set.");
            return;
        }
        console.log("Setting password: ", password);
        this._password = password;
        this.salt = this.makeSalt();
        console.log("Generated salt: ", this.salt);
        this.hashed_password = this.encryptPassword(password);
        console.log("Generated hashed password: ", this.hashed_password)
    })
    .get(function() {
        return this._password;
    });

GoalOrientedUserSchema.methods = {
    makeSalt: function() {
        return Math.round((new Date().valueOf() * Math.random())) + '';
    },
    encryptPassword: function(password) {
        if (!password) {
            console.error("Encryption failed: Password is missing.");
            return '';
        }
        if (!this.salt) {
            console.error("Encryption failed: Salt is missing.");
            return '';
        }
        try {
            const encrypted = crypto
                .createHmac('sha1', this.salt)
                .update(password)
                .digest('hex');
            console.log("Encrypted password: ", encrypted);
            return encrypted;
        } catch (error) {
            console.log("Encryption error: ", error);
            return '';
        }
    },
    authenticate: function(plainText) {
        return this.encryptPassword(plainText) === this.hashed_password;
    }
}

/* ************************************************************************** */

module.exports = mongoose.model('goal_oriented_users', GoalOrientedUserSchema);

/* ************************************************************************** */