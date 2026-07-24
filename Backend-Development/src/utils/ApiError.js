/**
 * A custom error class utility designed to standardize API error responses.
 * Inherits from the native JavaScript Error class.
 */
class ApiError extends Error {
    constructor(
        statusCode,                          // HTTP Status Code (e.g., 400, 404, 500)
        message = "Something went wrong",    // Default generic error message
        errors = [],                         // Array to hold multiple error details (e.g., validation errors)
        stack = ""                           // Optional manual error stack trace
    ){
        // Call the parent Error constructor to handle the message property
        super(message)
        
        this.statusCode = statusCode
        this.data = null                     // Always null for error payloads
        this.message = message 
        this.success = false                 // Helps frontend easily flag API failures
        this.errors = errors                

        // Handle the stack trace tracking
        if (stack) {
            this.stack = stack            
        } else {
            // Generates a clean stack trace leading up to this file, omitting the constructor
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export { ApiError }