/* ************************************************************************** */

/*
    Application: TrackFit
    File name: goalOrientedUserService.js
*/

/* ************************************************************************** */

const GoalOrientedUserService = (auth) => ({

    /* ********************************************************************** */

    async createGoalOrientedUser(dataWithReTypedPassword) {
        console.log(`${dataWithReTypedPassword} received at 
                frontend/src/components/services/goalOrientedUserService.js`);

        const { reTypedPassword, ...data } = dataWithReTypedPassword;

        try {
            let response = await fetch("/api/goalorientedusers/", {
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
            console.log(`Error caught at frontend/src/components/services/
                goalOrientedUserService.js`, err);
        }
    },

    /* ********************************************************************** */

    async findOneGoalOrientedUser(id) {
        console.log(`Logging id at frontend/src/services/
            goalOrientedUserService.js:`, id);
        try {
            const response = await fetch(`/api/goalorientedusers/${id}`, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${auth.token}`,
                    'Accept': 'application/json'
                }
            });

            console.log(`Raw response object at /frontend/src/services
                /goalOrientedUserService.js: ${response}`);

            if (!response.ok) {
                console.error(`Response status at /frontend/src/services
                    /goalOrientedUserService.js:`, response.status);
                console.error(`Response message at /frontend/src/services
                    /goalOrientedUserService.js:`, await response.text());
                throw new Error("Failed to fetch user details.");
            }

            const data = await response.json();
            console.log(`Parsed Response Data at /frontend/src/services
                /goalOrientedUserService.js:`, data); 
            return data;
        } catch (err) {
            console.error("Error fetching user details:", err);
        }
    },

    /* ********************************************************************** */

    async assignFitnessProfessional() {
        console.log(`Starting to assign fitness professional at /frontend/src/
            services/goalOrientedUserService.js`);
        try {
            const response = await fetch(
                    "/api/goalorientedusers/assignfitnessprofessional", {
                method: "GET",
                headers: {
                    'Accept': 'application/json'
                }
            });
            if (!response.ok){
                if (response.status === 404) {
                    console.log(`At /frontend/src/services
                        /goalOrientedUserService.js. No support role users available.`);
                    return { supportRoleUserId: null };
                }
                throw new Error(`At /frontend/src/services
                    /goalOrientedUserService.js. Failed to to assign fitness 
                    professional. Status: ${response.status}`);
            }

            const data = await response.json();

            console.log(`At /frontend/src/services` +
                `/goalOrientedUserService.js logging in parsed response: `, 
                data);
            return data;
        } catch (err) {
            console.error(`Error at /frontend/src/services
                /goalOrientedUserService.js: Could not assign fitness 
                professional.`);
            throw err;
        }
    }

    /* ********************************************************************** */
});

/* ************************************************************************** */

module.exports = GoalOrientedUserService;

/* ************************************************************************** */