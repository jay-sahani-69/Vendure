import handleAsyncError from "../utils/handleAsyncError.js";
import User from "../models/user.model.js"
import HandleError from "../utils/handleError.js";
import { sendToken } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from "crypto"


// 1️⃣ USER REGISTRATION
export const registerUser = handleAsyncError(async (req, res, next) => {
    const {name, password, email} = req.body;
    const user = await User.create({
        name,
        email,
        password,
        avatar: {
            public_id: "this is temp id",
            url : "this is temp url"
        },
    });
    sendToken(user,201,res);
})

// 2️⃣ USER LOGIN
export const loginUser = handleAsyncError(async (req,res,next) => {
    const {email,password} = req.body;
    if(!email || !password){
        return next(new HandleError(400,"Email or Password can not be empty."));
    }
    const user = await User.findOne({email}).select('+password');
    if(!user){
        return next(new HandleError(400, "Invalid Email or Password."));
    }
    const isPasswordValid = await user.verifyPassword(password);
    console.log(isPasswordValid);
    
    if(!isPasswordValid){
        return next(new HandleError(400, "Invalid Email or Password."));
    }
    
    sendToken(user,200,res);
})

// 3️⃣LOGOUT USER
export const logout = handleAsyncError(async(req,res,next) => {
    res.cookie('token',null,{
        expires: new Date(Date.now()),
        httpOnly: true
    })
    res.status(200).json({
        success: true,
        message: "Successfyly logged out."
    })
})

// 4️⃣FORGOT PASSWORD RESET LINK
export const requestPasswordReset = handleAsyncError(async(req,res,next) => {
    const {email} = req.body;
    const user = await User.findOne({email});
    if(!user) return next(new HandleError(404, "User does not exists"));
    let resetToken;
    try {
        resetToken = user.generatePasswordResetToken();
        await user.save({validateBeforeSave: false});
        console.log("reset token",resetToken);        
    } catch (error) {
        console.log("Error",error);
        return next(new HandleError(500,"Could not save a reset token. Please try again later."))
    }

    const resetPasswordURL = `http://localhost:8080/api/v1/reset/${resetToken}`;
    const message = `Use the following link to reset your password:\n${resetPasswordURL}. \n\nThis link will expire in 30 minutes. \n\nIf you didn't request a password reset, please ignore this mail.`;
    try {
        await sendEmail({
            email: user.email,
            subject: "Password Reset Request.",
            message
        })

        res.status(200).json({
            success: true,
            message: `Email send to ${user.email} Successfully.`
        })

    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save({validateBeforeSave: false});
        return next(new HandleError(500, 'Email could not be sent. Please try again later.'))
    }
})

// 5️⃣RESET PASSWORD
export const resetPassword = handleAsyncError(async(req,res,next) => {
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: {$gt : Date.now()}
    })
    if(!user) next(new HandleError(404, 'Reset Password token is invalid or has been expired'));
    const {password, conformPassword} = req.body;
    if(password !== conformPassword) return next(new HandleError(400, "Password doesn't match"));
    user.password = password;
    user.resetPasswordExpire = undefined;
    user.resetPasswordToken = undefined;
    await user.save();
    sendToken(user,200,res);
})

// 6️⃣GETTING USER DETAILS
export const getUserDetails = handleAsyncError(async(req,res,next) => {
    const user = await User.findById(req.user.id);
    res.status(200).json({
        success: true,
        user 
    })
})

// 8️⃣UPDATE PASSWORD
export const updatePassword=handleAsyncError(async(req,res,next) => {
    const {oldPassword, newPassword, confirmPassword} = req.body;
    const user = await User.findById(req.user.id).select("+password");
    const checkPasswordMatch = await user.verifyPassword(oldPassword);
    if(!checkPasswordMatch) return next(new HandleError(400, 'Old password is incorrect'));
    if(newPassword !== confirmPassword) return next(new HandleError(400, "Password does not match."));
    user.password = newPassword;
    user.save();
    sendToken(user,201,res);
})

// 9️⃣PROFILE UPDATE
export const updateProfile = handleAsyncError(async(req,res,next) => {
    const {name, email} = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, {name,email}, {
        new: true,
        runValidators: true
    })
    res.status(200).json({
        success: true,
        message: "Profile updated successfuly.",
        user
    })
})

// ADMIN -- GET ALL USERS
export const getAllUsers = handleAsyncError(async(req,res,next) => {
    const users = await User.find();
    res.status(200).json({
      success: true,
      users
    })
})

// ADMIN -- GET A SINGLE USER
export const getSingleUser = handleAsyncError(async(req,res,next) => {
    const user = await User.findById(req.params.id);
    res.status(200).json({
      success: true,
      user
    })
})

// ADMIN -- UPDATE SINGLE USER ROLE
export const updateUserRole = handleAsyncError(async(req,res,next) => {
    const user = await User.findByIdAndUpdate(req.params.id, {role: req.body.role},{
        new: true,
        runValidators: true
    });
    if(!user) return next(new HandleError(400, "User doesn't exists"));
    res.status(200).json({
        success: true,
        message: "User role updated sucessfully.",
        user
    })
})

// ADMIN -- DELETE USER PROFILE
export const deleteUser = handleAsyncError(async(req,res,next) => {
    const user = await User.findByIdAndDelete(req.params.id);
    if(!user) next(new HandleError(404,"User does not exists."));
    res.status(200).json({
        success: true,
        message: "User deleted successfuly.",
        user
    })
}) 