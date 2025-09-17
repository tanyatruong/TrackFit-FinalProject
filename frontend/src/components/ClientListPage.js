/* ************************************************************************** */

/*
    Application: TrackFit
    File name: ClientListPage.js
*/

/* ************************************************************************** */

import React, { useEffect, useState } from "react";
import { useAuth } from "../services/authorizationService";
import { useNavigate } from "react-router-dom";
import SupportRoleUserService from "../services/supportRoleUserService";

import classes from "../css/ClientListPageStyles.module.css";

/* ************************************************************************** */

function ClientListPage() {

    const { auth, isUserAuthenticated } = useAuth();
    const [clients, setClients] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        
        const isAuthenticated = isUserAuthenticated();

        if (!isAuthenticated) {
            console.error("User is not authenticated. Redirecting to login...");
            navigate('/login'); 
            return;
        }

        const fetchClients = async() => {
            console.log(`At /frontend/src/components/ClientListPage.js. ` +
                `Starting to fetch clients of Support Role User with id: ` +
                `${auth.userId}`);
            const result = await SupportRoleUserService(auth)
                .findAllClients(auth.userId);
            const goalOrientedusers = result.map(item => item._doc);
            if (goalOrientedusers && goalOrientedusers.length > 0) {
                console.log(`At /frontend/src/components/ClientListPage.js. ` +
                    `Result: ${JSON.stringify(goalOrientedusers, null, 2)}`);
                setClients(goalOrientedusers);
            } else {
                console.error(`Error at frontend/src/components` +
                    `/ClientListPage.js: No clients found.`);
            }
        }
        fetchClients();
    }, [auth, isUserAuthenticated, navigate]);

    return (
        <div className = {classes.wrapper} >
            <div>
                <h1>Client List</h1>
            </div>
            <div className = {classes.list}> 
                { clients.length > 0 ? (
                    <ul>
                        {clients.map((client, index) => (
                            <li key={client._id || index}>
                                <p>{client.name}</p>
                                <button onClick = { () =>
                                        navigate(`/clientpage/${auth.userId}/${client._id}`,
                                            { state: { client } }
                                        )}> 
                                    View Details 
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No clients found.</p>
                )}
            </div>
        </div>
    );
}

/* ************************************************************************** */

export default ClientListPage;

/* ************************************************************************** */