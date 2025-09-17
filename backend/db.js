/* ************************************************************************** */

/*
    Application: TrackFit
    File name: db.js
*/

/* ************************************************************************** */

const mongoose = require("mongoose");

/* ************************************************************************** */

async function createConnection() {
    try {
        // Use environment variable for MongoDB URI
        const mongoUri = process.env.MONGO_URI;
        
        if (!mongoUri) {
            throw new Error('MONGO_URI environment variable is not set');
        }
        
        console.log('Connecting to MongoDB with URI:', mongoUri.replace(/\/\/.*@/, '//***:***@')); // Hide credentials in logs
        const connection = await mongoose.connect(mongoUri);

        console.log("Connected to MongoDB!");

        return {
            execute: async(model, operation, params = {}) => {
                try {
                    switch (operation) {
                        case 'find':
                            console.log(`\nUsing model.find() at ` +
                                `/backend/db.js.\n`);
                            return await model.find(params.filter || params);
                        case 'findOne':
                            return await model.findOne(params.filter || params);
                        case 'create':
                            console.log(`\nAt /backend/db.js: Creating a ` +
                                `document with params: ` +
                                `${JSON.stringify(params, null, 2)}`);
                            if (params.instance) {
                                try {
                                    const result = await params.instance.save();
                                    console.log("Document successfully saved:", result);
                                    return result;
                                } catch (error) {
                                    console.error("Error saving instance:", error);
                                    throw error;
                                }
                            } else {
                                return await model.create(params);
                            }
                        case 'updateOne':
                            if (params.arrayFilters) {
                                return await model.updateOne(
                                    params.filter, 
                                    params.update, 
                                    {
                                        arrayFilters: params.arrayFilters 
                                    }
                                );
                            }
                            return await model.updateOne(params.filter, 
                                params.update);
                        case 'delete':
                            return await model.deleteOne(params);
                        default:
                            throw new Error('Unsupported Operation');
                    }
                } catch(err) {
                    console.error("Error executing query:", err);
                    throw err;
                }
                
            },
            close: async() => {
                try {
                    await mongoose.connection.close();
                    console.log("Connection closed successfully!")
                } catch (err) {
                    console.error("Error closing the connection:", err);
                    throw err;
                }
            }
        }
    } catch(err) {
        console.error("Error connecting to MongoDB:", err);
        throw err;
    }
}

/* ************************************************************************** */

module.exports = createConnection();

/* ************************************************************************** */