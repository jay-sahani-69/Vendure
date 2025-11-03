import HandleError from "../utils/handleError.js";

export default (err,req,res,next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Internal server error.";

    // Cast error
    if(err.name ==='CastError'){
        const message = `This is invalid resource ${err.path}`;
        err = new HandleError(404,message);
    }
    
    return res.status(err.statusCode).json({
        success : false,
        message : err.message
    })
}