import { User } from "../models/user.model.js";
import errorhandler from "../error/error.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// ✅ Register User
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password)
            return next(new errorhandler("All fields are required", 400));

        let user = await User.findOne({ email });
        if (user) return next(new errorhandler("User already exists", 400));

        user = await User.create({ name, email, password });

        const token = user.getJWTToken();

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user
        });
    } catch (error) {
        next(error);
    }
};

// ✅ Login User
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return next(new errorhandler("Please provide email and password", 400));

        const user = await User.findOne({ email }).select("+password");
        if (!user) return next(new errorhandler("Invalid email or password", 401));

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return next(new errorhandler("Invalid email or password", 401));

        const token = user.getJWTToken();

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user
        });
    } catch (error) {
        next(error);
    }
};

// ✅ Get User Profile
export const getUserProfile = async (req, res, next) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "");
        if (!token) return next(new errorhandler("Not authorized, no token", 401));

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const user = await User.findById(decoded.id);

        if (!user) return next(new errorhandler("User not found", 404));

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};
