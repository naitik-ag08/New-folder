/**
 * A higher-order function wrapper that eliminates the need for redundant 
 * try/catch blocks in asynchronous Express controllers.
 * It catches any rejected promises and forwards them straight to the global error middleware.
 */
const asyncHandler = (requestHandler) => {
    
    return (req, res, next) => {
        // Safely resolve the controller function as a Promise.
        // If an error is thrown inside 'requestHandler', the .catch() automatically 
        // hooks into Express's 'next()' mechanism to gracefully handle the failure.
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err));
    };
};

export { asyncHandler };