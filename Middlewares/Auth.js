import jwt from "jsonwebtoken";
import { User } from "../Models/Users.js";


export const IsAuthenticated = async (req,res,next) => {
    const token = req.header('Auth')

    if (!token) return res.json({ message: "login first", success: false })
    // console.log("check token", token)

    const decoded = jwt.verify(token, process.env.JWT)
    const id = decoded.userId

    let user = await User.findById(id)
    if (!user) return res.json({ message: "user not found", success: false })

        req.user = user;

        next();
        
}