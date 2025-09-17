/* ************************************************************************** */

/*
    Application: TrackFit
    File name: supportRoleUserService.js
*/

/* ************************************************************************** */


const SupportRoleUserService = (auth) => ({

    /* ********************************************************************** */

    async createSupportRoleUser(dataWithReTypedPassword) {
        console.log(`${dataWithReTypedPassword} received at 
                frontend/src/components/services/supportRoleUserService.js`);

        const { reTypedPassword, ...data } = dataWithReTypedPassword;

        try {
            let response = await fetch("/api/supportroleusers/", {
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
                supportRoleUserService.js`, err);
        }
    },

    /* ********************************************************************** */

    async findOneSupportRoleUser(id) {
        console.log(`Logging id at frontend/src/services/
            supportRoleUserService.js:`, id);
        try {
            const response = await fetch(`/api/supportroleusers/${id}`, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${auth.token}`,
                    'Accept': 'application/json'
                }
            });

            console.log(`Raw response object at /frontend/src/services
                /supportRoleUserService.js: ${response}`);

            if (!response.ok) {
                console.error(`Response status at /frontend/src/services
                    /supportRoleUserService.js:`, response.status);
                console.error(`Response message at /frontend/src/services
                    /supportRoleUserService.js:`, await response.text());
                throw new Error("Failed to fetch user details.");
            }

            const data = await response.json();
            console.log(`Parsed Response Data at /frontend/src/services
                    /supportRoleUserService.js:`, data); 
            return data;
        } catch (err) {
            console.error("Error fetching user details:", err);
        }
    },

    /* ********************************************************************** */

    async findAllClients(id) {
        try {
            console.log(`At /frontend/src/services` +
                `/supportRoleUserService.js. About to fetch all clients of ` +
                `Support Role User with id: ${id}.`);
            const response = await fetch(
                    `/api/supportroleusers/${id}/findallclients`, {
                method: "GET",
                headers: {
                    'Authorization': `Bearer ${auth.token}`,
                    'Accept': 'application/json',
                    'Content-type': 'application/json'
                }
            });
            if (!response.ok){
                throw new Error(`At /frontend/src/services` +
                    `/supportRoleUserService.js. Failed to to find all ` +
                    `clients. Status: ${response.status}`);
            }

            const data = await response.json();

            console.log(`At /frontend/src/services` +
                `/supportRoleUserService.js logging in parsed response: `, 
                data);
            return data;
        } catch (err) {
            console.error(`Error at /frontend/src/services` +
                `/supportRoleUserService.js: Could not find all clients.`);
            throw err;
        }
    }

    /* ********************************************************************** */

});

/* ************************************************************************** */

module.exports = SupportRoleUserService;

/* ************************************************************************** */