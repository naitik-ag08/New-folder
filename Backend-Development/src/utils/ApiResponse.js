/**
 * A utility class designed to standardize successful API response payloads.
 * Ensures the frontend consistently receives data, status messages, and success flags.
 */
class ApiResponse {
    constructor(
        statusCode,        // HTTP status code (e.g., 200, 201)
        data,              // The data payload returned to the client (Objects, Arrays, etc.)
        message = "Success" // A brief descriptive message, defaults to "Success"
    ){
        this.statusCode = statusCode
        this.data = data
        this.message = message
        
        // This strictly checks if the status code is a standard HTTP Success (<400)
        this.success = statusCode < 400
    }
}

export { ApiResponse }