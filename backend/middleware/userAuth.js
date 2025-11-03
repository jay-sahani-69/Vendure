import handleAsyncError from "../utils/handleAsyncError.js";
import HandleError from "../utils/handleError.js";
import jwt from 'jsonwebtoken'
import user from "../models/user.model.js";


export const verifyUserAuth=handleAsyncError(async(req,res,next) => {
    const {token} = req.cookies;
    if(!token) {
        return next(new HandleError(400,"Authentication is missing. Login to continue."))
    }
    const decodedData = jwt.verify(token,process.env.JWT_SECRET_KEY)
    // console.log(decodedData);
    req.user = await user.findById(decodedData.id);
    // console.log(req.user);
    next();
})

export const roleBasedAccess = (...roles) => {
    return(req,res,next) => {
        if(!roles.includes(req.user.role)){
            return next(new HandleError(400, `Role ${req.user.role} is not allowed to access the resource.`))
        }
        next();
    }
}