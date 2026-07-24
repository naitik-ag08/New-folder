import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

/**
 * Establishes a connection to the MongoDB database.
 * Asynchronous function since network operations take time to resolve.
 */
const connectDB = async () => {
    try {
        // Appends the database name to the base URI and awaits the connection.
        // Returns a massive connection object containing cluster metadata.
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        
        // Log success. connection.host ensures you know exactly which cluster/host you connected to 
        // (e.g., local development vs. production cloud database).
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        // Log the exact database error for debugging.
        console.log("MONGODB connection FAILED ", error);
        
        // Terminate the Node.js process immediately. 
        // '1' signifies an exit due to an unhandled exception/error.
        // If the DB is down, the entire server is useless, so it's best to crash early.
        process.exit(1)
    }
}

// Export the function as the default export so it can be cleanly imported in src/index.js
export default connectDB