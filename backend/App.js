/* ************************************************************************** */

/*
    Application: TrackFit
    File name: App.js
*/

/* ************************************************************************** */

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const db = require("./db");
const SupportRoleUserRouter = require("./routes/supportRoleUserRouter");
const GoalOrientedUserRouter = require("./routes/goalOrientedUserRouter");
const AuthorizationRouter = require("./routes/authorizationRouter");
const WorkoutRouter = require("./routes/workoutRouter");

/* ************************************************************************** */

class App {

    constructor() {
        this.app = express();
        this.configureMiddlewares();
		this.configureRoutes();
		this.configureReactBuild();
		this.configureErrorHandling();
    }

    configureMiddlewares() {

        const requestOrigin = process.env.FRONTEND_URL 
            || "http://localhost:3000";
        
        // Allow multiple origins for production
        const allowedOrigins = [
            "http://localhost:3000",
            "https://trackfit.vercel.app",
            "https://trackfit.netlify.app"
        ];
        
        // Add custom frontend URL if provided
        if (process.env.FRONTEND_URL) {
            allowedOrigins.push(process.env.FRONTEND_URL);
        }
		
		const jwtSecret = process.env.JWT_SECRET || "trackfit_jwt_secret_key";

        this.app.use(
            cors({
				origin: allowedOrigins,
				methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
				allowedHeaders: ["Content-Type", "Authorization"],
				credentials: true
			})
        )

		this.app.use(express.json({ limit: '10mb' }));
		this.app.use(express.urlencoded({ limit: '10mb', extended: true }));
		this.app.locals.jwtSecret = jwtSecret;

    }

	configureRoutes() {
		this.app.use("/api/supportroleusers", SupportRoleUserRouter);
		this.app.use("/api/goalorientedusers", GoalOrientedUserRouter);
		this.app.use("/api/auth", AuthorizationRouter);
		this.app.use("/api/workouts", WorkoutRouter);
	}

	configureReactBuild() {
		
		this.app.use((req, res, next) => {
			const filePath = path.join(__dirname, "../frontend/build", req.url);
			console.log(`Request: ${req.url}`);
			console.log(`Resolved Path: ${filePath}`);
			console.log(`File Exists: ${fs.existsSync(filePath)}`);
			next();
		});
		/* this.app.use((req, res, next) => {
            console.log(`Static file request: ${req.url}`);
            next();
        }); */
        this.app.use(express.static(path.join(__dirname, "../frontend/build")));

        this.app.get("*", (req, res) => {
            res.sendFile(path.join(__dirname, "../frontend/build", "index.html"));
        });
    }

	configureErrorHandling() {
		this.app.use((err, req, res, next) => {
			console.error(err.stack);
			res
				.status(err.status || 500)
				.json({ 
					message: err.message || "An unexpected error occurred."
				});
		});
	}

	async startServer(port) {
		try {

			const database = await db;
			console.log("Connected to database");
			this.app.locals.db = database;
			
			this.app.listen(port, () => {
				console.log(`Server started on port ${port}`);
			});

		} catch(err) {
			console.error("Error connecting to the database:", err)
		}
	}

}

/* ************************************************************************** */

module.exports = App;

/* ************************************************************************** */