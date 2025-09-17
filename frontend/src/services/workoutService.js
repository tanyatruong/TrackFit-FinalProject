/* ************************************************************************** */

/*
    Application: TrackFit
    File name: workoutService.js
*/

/* ************************************************************************** */

const WorkoutService = (auth) => ({

    /* ********************************************************************** */

    async createWorkout(data) {
        console.log(`\nData received at frontend/src/components/services/` +
            `workoutService.js: ${JSON.stringify(data, null, 2)}\n`);

        try {
            let response = await fetch("/api/workouts/", {
                method: "POST",
                headers: {
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            const { message } = await response.json();
            return message;
        } catch(err) {
            console.log(`Error caught at frontend/src/components/services/` +
                `workoutService.js: ${err}`);
        }
    },

    /* ********************************************************************** */

    async findAllWorkouts() {
        try {
            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js. About to fetch all workouts\n`);
            const response = await fetch(
                    `/api/workouts/`, {
                method: "GET",
                headers: {
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                }
            });
            if (!response.ok){
                throw new Error(`\nAt /frontend/src/services` +
                    `/workoutService.js. Failed to to find all ` +
                    `workouts. Status: ${response.status}\n`);
            }

            const data = await response.json();

            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js logging in parsed response: ${data}`);
            return data;
        } catch (err) {
            console.error(`\nError at /frontend/src/services` +
                `/workoutService.js: Could not find all workouts.\n`);
            throw err;
        }
    },

    /* ********************************************************************** */

    async updateOneWorkout(workoutId, updatedData) {
        try {
            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js. About to update one workout.\n`);
            let response = await fetch(`/api/workouts/${workoutId}`, {
                method: "PATCH",
                headers: {
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            });
            const { message } = await response.json();
            return message;
        } catch (err) {
            console.error(`\nError at /frontend/src/services` +
                `/workoutService.js: Could not update workout.\n`);
        }
    },

    /* ********************************************************************** */

    async findWorkoutsByClientId(clientId) {
        try {
            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js. About to fetch workouts for client ` +
                `with ID: ${clientId}\n`);
            const response = await fetch(
                    `/api/workouts/getbyclientid/${clientId}`, {
                method: "GET",
                headers: {
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                }
            });
            if (!response.ok){
                throw new Error(`\nAt /frontend/src/services` +
                    `/workoutService.js. Failed to to find ` +
                    `workouts. Status: ${response.status}\n`);
            }

            const data = await response.json();

            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js logging in parsed response: ${JSON.stringify(data, null, 2)}`);
            return data;
        } catch (err) {
            console.error(`\nError at /frontend/src/services` +
                `/workoutService.js: Could not find workouts.\n`);
            throw err;
        }
    },

    /* ********************************************************************** */

    async updateWorkoutCompletion(workoutId, updatedData) {
        try {
            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js. About to update one workout.` + 
                `\nWorkout ID: ${workoutId}` +
                `\nData being sent to backend: ` +
                `${JSON.stringify(updatedData, null, 2)}\n`);
            let response = await fetch(`/api/workouts/completion/${workoutId}`, {
                method: "PATCH",
                headers: {
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            });
            const { message } = await response.json();
            return message;
        } catch (err) {
            console.error(`\nError at /frontend/src/services` +
                `/workoutService.js: Could not update workout.\n`);
        }
    },

    /* ********************************************************************** */

    async updateSetsAndRepsCompletion(workoutId, updatedData) {
        try {
            console.log(`\nAt /frontend/src/services` +
                `/workoutService.js. About to update one workout.\n`);
            let response = await fetch(`/api/workouts/setandrepcompletion/${workoutId}`, {
                method: "PATCH",
                headers: {
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            });
            const { message } = await response.json();
            return message;
        } catch (err) {
            console.error(`\nError at /frontend/src/services` +
                `/workoutService.js: Could not update workout.\n`);
        }
    }

});

/* ************************************************************************** */

module.exports = WorkoutService;

/* ************************************************************************** */