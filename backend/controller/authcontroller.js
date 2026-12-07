
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, age, role } = req.body;

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const allowedroles = ["customer", "admin", "manager", "technician"];

        if (!allowedroles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedpassword,
            age,
            role
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age,
                role: data.role
            }
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        next(error);
    }
};


const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "No user found"
            });
        }

        const validpassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is incorrect"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};


module.exports = { registerUser, loginUser };
