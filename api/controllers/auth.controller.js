import { User } from "../models/index.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const authController = {

    async registerUser(req,res) {
        const hashedPassword = await argon2.hash(req.body.password);
        try {
        const user = await User.create({username: req.body.username, password: hashedPassword});
        res.status(201).json({id:user.id,username:user.username})
        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.status(409).json({error: "Username already exists"});
            }
            res.status(500).json({error : "Internal Server Error"});
        }
    },

    async loginUser (req,res) {
        const user = await User.findOne({
            where: {
                username:req.body.username
            }
        })
        if (!user || !await argon2.verify(user.password,req.body.password)) {
            return res.status(401).json({error: "Invalid username or password"});
        }
        const token = jwt.sign({user_id:user.id}, process.env.JWT_SECRET, {
            expiresIn: "1h"
        });
        res.status(200).json({ token });
    },
};