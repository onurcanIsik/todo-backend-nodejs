
const bcrypt = require("bcrypt");
const User = require("../models/Users");
const jwt = require("jsonwebtoken");

async function userRegister({email, password, username}) {
    if(!email || !password || !username) {
        const err = new Error("Missing parameters");
        err.statusCode = 400;
        throw err;
    }

    const existingEmail = await User.findOne({email: email});
    if(existingEmail) {
        const err = new Error("Email already in use");
        err.statusCode = 409;
        throw err;
    }

    const existingUsername = await User.findOne({username: username.toLowerCase()});
    if(existingUsername) {
        const err = new Error("Username already in use");
        err.statusCode = 409;
        throw err;
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create ({
        email,
        passwordHash,
        username: username.toLowerCase(),
    });

    return {
        id: user._id,
        email: user.email,
        username: user.username,
        createdAt: user.createdAt,
    }
}


async function userLogin({email,password}) {
    if(!email || !password) {
        const err = new Error("Missing parameters");
        err.statusCode = 400;
        throw err;
    }

    const user = await User.findOne({email: email});
    if(!user) {
        const err = new Error("Invalid email or password");
        err.statusCode = 401;
        throw err;
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if(!isPasswordValid) {
        const err = new Error("Invalid email or password");
        err.statusCode = 401;
        throw err;
    }

    const token = jwt.sign(
        {
            sub: user._id.toString()
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    )

    return {
        token,
        user: {
            id: user._id,
            email: user.email,
            username: user.username,
            createdAt: user.createdAt,
        }
    }
}


module.exports = { userRegister, userLogin };